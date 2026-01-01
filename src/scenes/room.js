import { createButton } from "../adds/buttons.js";
import { setPosition } from "../adds/position.js";
import { makeClouds } from "../entities/clouds.js";
import { makeEnemy } from "../entities/enemyBoss.js";
import { makeDrone } from "../entities/enemyDrone.js";
import { makePlayer } from "../entities/player.js";
import { setBackgroundColor, setCameraControls, setCameraZones, setMapColliders, setMapZones } from "./roomUtils.js";
export function room(k,roomData){
    setBackgroundColor(k,'#a2aed7')
    k.setGravity(800)

    k.camScale(4);
    
    const roomLayers=roomData.layers;

   const button=createButton(k,"Menu",150,45,k.camPos().x+710,30,30,'menu')
    
    k.onKeyPress('k',()=>console.log(k.camPos()))

    
    const map=k.add([
        k.sprite('map'),
        k.pos(0)
    ]);

    const zones=roomLayers[5].objects;
    const colliders=roomLayers[3].objects;
    const cameras=roomLayers[6].objects;
    setMapZones(k,map,zones);
    setMapColliders(k,map,colliders);
    const player=map.add(makePlayer(k));

    setCameraZones(k,map,cameras);
    k.camPos(map.pos.x+200,map.pos.y+155);

    const positions=roomLayers[4].objects;
    const enemy=map.add(makeEnemy(k));
  //  const drone=map.add(makeDrone(k));
    for(const position of positions){
        if(position.name==='player'){
            setPosition(player,position.x,position.y);
            player.setControls();
            player.respawnIfOutOfBounds();
            player.setEvents();
            player.enablePassthrough();
        }
        if(position.name==='enemy'){
            enemy.setBehavior();
            enemy.setEvents();
            setPosition(enemy,position.x,position.y);
        };
        if(position.name==='drone'){continue
            setPosition(drone,position.x,position.y);
            drone.setBehavior();
            drone.setEvents();
        };
        
    };
    // const spawnClouds=async()=>{
    //     const clouds=makeClouds(k,k.vec2(map.pos+400,400));

    //     clouds.move(-300,0);
    //     clouds.onExitScreen(()=>{
            
    //         });

    //     const waitTime=k.rand(0.5,3);
    //     k.wait(waitTime,spawnClouds);
    //     console.log('w')
    // };
    // spawnClouds();

    setCameraControls(k,map,player);
    k.onKeyPress('p',()=>{
        console.log(`player pos:${player.pos}`)
        console.log(`camera pos:${k.camPos()}`)
    });

}