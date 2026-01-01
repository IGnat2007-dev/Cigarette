export function makeDrone(k){

    return k.make([
        k.sprite('drone',{anim:'flying'}),
        k.pos(),
        k.area({shape:new k.Rect(k.vec2(0),12,12)}),
        k.anchor('center'),
        k.body({gravityScale:0}),
        k.state('patrol-left',[
            'patrol-left',
            'patrol-right',
            'alert',
            'follow',
            'attack',
            'explode'
        ]),
        'drone',
        {
        followRange:100,    
        attackRange:30,
        speed:50,
        persuitSpeed:70,

        setBehavior(){
            const player=k.get('player',{recursive:true})[0];
        const direction=(player.pos<this.pos)?-1:1;        
            
            this.onStateEnter('patrol-left',async()=>{
                if(this.curAnim()!=='flying')this.play('flying');
               await k.wait(3,()=>{
                if(this.state==='patrol-left')this.enterState('patrol-right')});
            });
            this.onStateUpdate('patrol-left',()=>{
                if(this.pos.dist(player.pos)<this.followRange)this.enterState('alert');
        
                this.flipX=true;
                this.move(-this.speed,0);
                return;
            });

            this.onStateEnter('patrol-right',async()=>{
                if(this.curAnim()!=='flying')this.play('flying');
               await k.wait(3,()=>{
                if(this.state==='patrol-right'){
                this.enterState('patrol-left')
            };
            });
            });
            this.onStateUpdate('patrol-right',()=>{
                if(this.pos.dist(player.pos)<this.followRange)this.enterState('alert');
        
                this.flipX=false;
                this.move(this.speed,0);
                return;
            });
            this.onStateEnter('alert',()=>{
                k.wait(1,()=>{this.enterState('follow')})
            });

            this.onStateEnter('follow',()=>{
                if(this.curAnim('flying'))
                this.play('flying');
            });
            this.onStateUpdate('follow',()=>{          
                this.flipX=(player.pos<this.pos)?true:false;
                this.moveTo(player.pos,this.persuitSpeed);
                return;
            });
           
        },
        setEvents(){
            this.onAnimEnd((anim)=>{
                switch(anim){
                    case 'attack':this.enterState('follow');
                    break;
                    default:break;
                    
                }
            })
        }

        }
    ])
};