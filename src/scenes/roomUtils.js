import { state, statePropsEnum } from "../state/globalStateManeger.js";

export function setBackgroundColor(k,hexcolor){
    return k.add([
        k.rect(k.width(),k.height()),
        k.color(k.Color.fromHex(hexcolor))
    ]);
};

export function setMapColliders(k,map,colliders){
    for(const collider of colliders){

        if(collider.polygon){
            const coordinates=[];
            for(const point of collider.polygon){
                coordinates.push(k.vec2(point.x,point.y));
            };
                map.add([
                    k.pos(collider.x,collider.y),
                    k.area({shape:new k.Polygon(coordinates),collisionIgnore:'collider'}),
                    k.body({isStatic:true}),
                    'collider',
                    collider.type
                ]);
        }
        else{
            map.add([
            k.pos(collider.x,collider.y),
            k.area({shape:new k.Rect(k.vec2(0),collider.width,collider.height),collisionIgnore:'collider'}),
            k.body({isStatic:true}),
            'collider',
            collider.type
        ])
    }
    }
};

export function setCameraControls(k,map,player){


      k.onUpdate(()=>{
        if(player.pos.x>map.pos.x+200){

        k.camPos(player.pos.x,k.camPos().y)
        }
       
    });
  };

export function setCameraZones(k,map,cameras){
    
for (const camera of cameras) {
   const cameraZone = map.add([
    k.area({
    shape: new k.Rect(k.vec2(0), camera.width, camera.height),
    collisionIgnore: ["collider"],
      }),
      k.pos(camera.x, camera.y),
    ]);

    cameraZone.onCollide("player", () => {
      if (k.camPos().x !== camera.properties[0].value) {
        k.tween(
          k.camPos().y,
          camera.properties[0].value,
          0.8,
          (val) => k.camPos(k.camPos().x, k.camPos().y+1.1),
          k.easings.linear
        );
      }
    });
}
};

export function setMapZones(k,map,zones,){

    for(const zone of zones){
        if(zone.name==='door'){
            const doorZone= map.add([
            k.pos(zone.x,zone.y),
            k.sprite('door'),
            k.area({shape:new k.Rect(k.vec2(0),zone.width,zone.height)}),
            k.area(),
            k.opacity(1),
            'door-zone',
            {
                controlHandler:false,
                playerInZone:false,
                door_open:false,
                zoneUi:null,
            }
        ]);
        if(!doorZone.controlHandler){
                k.onKeyPress('x',()=>{

                    if(doorZone.playerInZone&&!doorZone.door_open){
                    doorZone.play('open-door');
                    doorZone.door_open=true;
                };
                });

        doorZone.controlHandler=true;
        };

        doorZone.onCollide('player',async()=>{
            if(doorZone.playerInZone)return;

            doorZone.playerInZone=true;
            
            if(!doorZone.zoneUi){
            doorZone.zoneUi=doorZone.add([
                k.pos(k.vec2(15,2)),
                k.anchor('center'),
                k.text('X',{font:'glyphmesss',size:20}),
                k.color(220,63,200),
                k.opacity(0)
            ]);

            await k.tween(doorZone.zoneUi.opacity,
                1,
                0.5,
                (val)=>{doorZone.zoneUi.opacity=val},
                k.easings.linear
            );
        };
            });

        doorZone.onCollideEnd('player',async()=>{
            
            doorZone.playerInZone=false;
            if(doorZone.zoneUi){
            await k.tween(
            doorZone.zoneUi.opacity,
                0,
                0.5,
                (val)=>doorZone.zoneUi.opacity=val,
                k.easings.linear
            );
                k.destroy(doorZone.zoneUi);
                doorZone.zoneUi=null;
            };

              if(doorZone.door_open){
                doorZone.play('shut-door');
                doorZone.door_open=false;
            };
                  
        });
};
if(zone.name==='hidden'){
    const hiddenPlatform=map.add([
            k.pos(zone.x,zone.y),
            k.area({shape:new k.Rect(k.vec2(0),zone.width,zone.height)}),
            k.body({isStatic:true}),
            k.opacity(1),
            k.sprite('hidden'),
            'hidden-platform',
        ]);
    }
if(zone.name==='lever'){
    const hiddenPlatform=k.get('hidden-platform',{recursive:true})[0];
        const leverZone=map.add([
            k.sprite('lever'),
            k.pos(zone.x,zone.y),
            k.area({shape:new k.Rect(k.vec2(0),zone.width,zone.height)}),
            'lever-zone',
            {
                controlHandler:false,
                isPlayerInZone:false,
                isLeverActive:false,
                isPlatformHidden:false,
                zoneUi:null
            }
        ]);

k.onUpdate(()=>{
      if(!leverZone.controlHandler){
k.onKeyPress('x',async()=>{
        if(leverZone.isPlayerInZone&&!leverZone.isLeverActive){
        leverZone.play('on');
        leverZone.isLeverActive=true;
        leverZone.zoneUi.text='O';
        if(!leverZone.isPlatformHidden){
            leverZone.isPlatformHidden=true;
            hiddenPlatform.unuse('body');
            k.tween(
                hiddenPlatform.opacity,
                0,
                0.5,
                (val)=>hiddenPlatform.opacity=val,
                k.easings.linear
            )
            };
    };
        
    leverZone.controlHandler=true;
    });
        };
        if(leverZone.controlHandler){
            k.onKeyPress('o',()=>{
                if(leverZone.isPlayerInZone&&leverZone.isLeverActive){
                    leverZone.play('off');
                    leverZone.isLeverActive=false;
                    leverZone.zoneUi.text='x';
                    if(leverZone.isPlatformHidden){
                        leverZone.isPlatformHidden=false;
                        hiddenPlatform.use(k.body({isStatic:true}));
                       k.tween(
                        hiddenPlatform.opacity,
                        1,
                        0.5,
                        (val)=>hiddenPlatform.opacity=val,
                        k.easings.linear
                    )
                    }
                };
                leverZone.controlHandler=false;
            });
        };
});
        leverZone.onCollide('player',async()=>{
        if(leverZone.isPlayerInZone)return;

            leverZone.isPlayerInZone=true;
          if(!leverZone.zoneUi){
                leverZone.zoneUi=leverZone.add([
                k.text('X',{font:'glyphmesss',size:12}),
                k.area(),
                k.anchor('center'),
                k.pos(k.vec2(0)),
                k.opacity(0)
            ]);
       await k.tween(
        leverZone.zoneUi.opacity,1,
        0.5,(val)=>{leverZone.zoneUi.opacity=val},
        k.easings.linear
        );
        };
        });

        leverZone.onCollideEnd('player',async()=>{

            if(!leverZone.isPlayerInZone)return;
            leverZone.isPlayerInZone=false;

        if(leverZone.zoneUi){
           await k.tween(leverZone.zoneUi.opacity,
                0,0.5,(val)=>leverZone.zoneUi.opacity=val,
                k.easings.linear
            );
            k.destroy(leverZone.zoneUi)
            leverZone.zoneUi=null;
        }
        })


    };
if(zone.name==='flue'){
    k.add([
    k.sprite('flue',{anim:'smoke'}),
    k.pos(zone.x,zone.y),
    k.area({shape:new k.Rect(k.vec2(0),zone.width,zone.height)}),
    'flue-zone'
    ])

}
}
}  