import kaboom from "../lib/kaboom.mjs"
export const scale=2;
export const k=kaboom({
  width:800*scale,
  height:620*scale,
   letterbox:true,
    global:false
})

k.loadSprite('map','../maps/map.png');
k.loadSprite("player", "../assets/sprites/u.png", {
  sliceX: 8,
  sliceY: 9,
  anims: {
    idle: { from: 0, to: 7, loop: true },
    run: { from: 8, to: 13, loop: true },
    jump: { from: 51, to: 51, loop: true },
    fall: { from: 54, to: 54, loop: true },
    salto:{from:55,to: 64,loop :true},
    explode: { from: 64, to: 69 },
    attack: { from: 24, to: 28, speed: 16 },
    shoot:{from:16,to:20,speed:16}
  },
});

k.loadSprite('bullet','../assets/sprites/bullet.png');
k.loadSprite('clouds','../assets/sprites/clouds.png');

k.loadSprite("burner", "../assets/sprites/burn3r.png", {
  sliceX: 5,
  sliceY: 6,
  anims: {
    idle: { from: 0, to: 3, loop: true },
    run: { from: 6, to: 8, loop: true },
    "open-fire": { from: 10, to: 14 },
    fire: { from: 15, to: 18, loop: true },
    "shut-fire": { from: 20, to: 23 },
    explode: { from: 25, to: 29 },
  },
});
k.loadSprite("drone", "./assets/sprites/dr0ne.png", {
  sliceX: 6,
  sliceY: 3,
  anims: {
    flying: { from: 0, to: 3, loop: true },
    attack: { from: 6, to: 11, loop: true },
    explode: { from: 12, to: 17 },
  },
});

k.loadSprite('door','./assets/sprites/door.png',{
  sliceX:4,
  sliceY:1,
  anims:{
    'open-door':{from:0, to:2},
    'shut-door':{from:3 ,to:0}
  }
});

k.loadSprite('lever','./assets/sprites/lever.png',{
  sliceX:2,
  sliceY:1,
  anims:{
  on:{from:0,to:1},
  off:{from:1,to:0}
  }
});

k.loadSprite('flue','./assets/sprites/flue.png',{
  sliceX:4,
  sliceY:1,
  anims:{
    smoke:{from:0,to:3,speed:5,loop:true}
  }
})
k.loadSprite('hidden','./assets/sprites/uniq_platform.png');
k.loadSprite('background','./assets/backgrounds/city 1/10.png');

k.loadFont("glyphmesss", "./assets/glyphmesss.ttf");

k.loadSound('bitch','../assets/sounds/bitch.mp3')
k.loadSound('boom','../assets/sounds/boom.wav');
k.loadSound("notify", "./assets/sounds/notify.mp3");
k.loadSound("boom", "./assets/sounds/boom.wav");
k.loadSound("health", "./assets/sounds/health.wav");
k.loadSound("flamethrower", "./assets/sounds/flamethrower.mp3");