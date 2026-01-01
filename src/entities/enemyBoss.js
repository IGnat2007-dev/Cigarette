import { state } from "../state/globalStateManeger.js";

export function makeEnemy(k){
   
    return k.make([
        k.pos(),
        k.sprite('burner',{anim:'run'}),
        k.area({shape:new k.Rect(k.vec2(0,10),12,12)}),
        k.health(2),
        k.anchor('center'),
        k.body(),
        k.state('idle',[
            'idle',
            'follow',
            'open-fire',
            'fire',
            'shut-fire',
            'explode'
        ]),
        'enemy',
        {
            stateUi:null,
            isAttacking:false,
            isBossDefited:false,
            durationTime:1,
            followRange:100,
            attackZone:30,
            persuitSpeed:80,
setBehavior(){
    const player=k.get('player',{recursive:true})[0];
    
    this.onStateEnter('idle',()=>this.play('idle'))
    this.onStateUpdate('idle',()=>{
        if(this.pos.dist(player.pos)<this.followRange)this.enterState('follow');
    });

    this.onStateEnter('follow',()=>{
        if(this.curAnim!=='run')this.play('run');
    });
    this.onStateUpdate('follow',()=>{
        
        this.flipX=player.pos.x<this.pos.x
        this.moveTo(k.vec2(player.pos),this.persuitSpeed);

        if(this.pos.dist(player.pos)<this.attackZone){
            this.enterState('open-fire') 
            return;
        }else if(this.pos.dist(player.pos)>this.followRange){
            this.enterState('idle');
            return;
        };
});

    this.onStateEnter('open-fire',()=>{
            this.play('open-fire');
    });

    this.onStateEnter('fire',()=>{
        const fireSound=k.play('flamethrower');
        if(this.curAnim()!=='fire')this.play('fire');

        const fireHitbox=this.add([
                k.area({shape:new k.Rect(k.vec2(0),70,10)}),
                k.pos(this.flipX ? -70:0,0),
                'fire-hitbox'
            ]);
        this.flipX=player.pos.x<=this.pos.x;

        fireHitbox.onCollide('player',()=>{
        player.hurt(1);
        state.current().playerHp-=1;
        });

        k.wait(this.durationTime,()=>{
        fireSound.stop();
        if(this.exists&&this.state==='fire'){
        this.enterState('shut-fire');    
        }
        })    
    });
    this.onStateUpdate('fire',()=>{
        if(this.health===0){
            this.enterState('explode');
        }
    })
            this.onStateEnd('fire',()=>{
        const fireHitbox=k.get('fire-hitbox',{recursive:true})[0];
        if(fireHitbox)k.destroy(fireHitbox)
    });

    this.onStateEnter('shut-fire',()=>{
        this.play('shut-fire')
    });
    this.onStateEnter('explode',async()=>{
        if(this.isBossDefited)return;
        this.isBossDefited=true;
        await this.play('explode');
        k.destroy(this)
        k.wait(4,()=>{makeEnemy()})

    });
},          
            setEvents(){
                this.onAnimEnd((anim) => {
                    switch (anim) {
                        case 'open-fire':
                            this.enterState('fire');
                            break;
                        case 'shut-fire':
                            this.enterState('follow');
                            break;
                        default:
                            break;
                    }
                });

            //    this.onDeath(async () => {
            //     this.play('explode');
            //     console.log(this.isBossDefited)
            //         k.play('boom', { volume: 0.5 }); // поправил опечатку
                    
            //     });
            },

        }
    ])
};