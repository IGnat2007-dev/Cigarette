import { state } from "../state/globalStateManeger.js";

export function makePlayer(k){
    return k.make([
         k.pos(),
    k.sprite("player"),
    k.area({ shape: new k.Rect(k.vec2(0, 18), 12, 12) }),
    k.anchor("center"),
    k.health(state.current().playerHp),
    k.body({ mass: 100, jumpForce: 320 }),
    k.doubleJump(1),
        'player',
        {
            speed:100,
            bullet_speed:300,
            bullet_life:1,
            isAttacking:false,
                enablePassthrough() {
            this.onBeforePhysicsResolve((collision) => {
          if (collision.target.is("passthrough") && this.isJumping()) {
            collision.preventResolution();
          }
        });
      },
            setControls(){
                k.onKeyDown((key)=>{
                    if(key==='left'&&!this.isAttacking){
                        if(this.curAnim()!=='run'&&this.isGrounded()){
                            this.play('run');
                        }
                        this.flipX=true;
                        this.move(-this.speed,0);
                        return;
                    }
                     if(key==='right'&&!this.isAttacking){
                        if(this.curAnim()!=='run'&&this.isGrounded()){
                            this.play('run');
                        }
                        this.flipX=false;
                        this.move(this.speed,0);
                        return;
                    }
                });

                k.onKeyPress((key)=>{
                    if(key==='enter'&&this.curAnim()!=='run'){
                    if(this.curAnim()!=='run'){
                        this.play('shoot');
                    }

                    const enemy=k.get('enemy',{recursive:true})[0];
                    const direction = this.flipX ? -1 : 1;
                    const offset_x = 16 * direction; 
                    const offset_y = 16; 
                    const startX = this.pos.x + offset_x;
                    const startY = this.pos.y + offset_y;

                    const bullet = k.add([
                        k.pos(startX, startY),
                        k.sprite('bullet'),
                        k.area({shape:new k.Rect(k.vec2(direction,0),6,6)}),
                        k.anchor('center'),
                        'bullet',
                        k.move(k.vec2(direction, 0), this.bullet_speed),
                    ]);

                    k.wait(this.bullet_life, () => {
                        if (bullet.exists()) { 
                            k.destroy(bullet);
                        }
                    });

                    bullet.onCollide('enemy',()=>{
                        enemy.hurt(1);
                        k.destroy(bullet)
                    })
                    
                    };

                if(key==='up'){
                    if(this.curAnim()!=='jump'){
                        this.play('jump');
                        this.doubleJump();
                    }};

                });

                  k.onKeyRelease(() => {
            if (
              this.curAnim() !== "idle" &&
              this.curAnim() !== "jump" &&
              this.curAnim() !== "fall" &&
              this.curAnim() !== "attack"
            )
              this.play("idle");
          });
            },
            respawnIfOutOfBounds(){
                k.onUpdate(()=>{
                    if(this.pos.y>1000)k.go('room')
                })
                },
            
            setEvents(){
                this.onFall(()=>{
                    if(this.curAnim()!=='fall')this.play('fall')
                });
                this.onFallOff(()=>this.play('fall'));
                this.onGround(()=>this.play('idle'));
                this.onHeadbutt(()=>this.play('fall'));

                this.onDeath(async()=>{
                    await this.play('explode');
                    k.play('bitch');
                    k.go('room')
                })
            }
        },
        
    ])
}