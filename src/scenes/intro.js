import { createButton } from "../adds/buttons.js";
import { setBackgroundColor } from "./roomUtils.js";

export function intro(k){
k.camScale(1)
setBackgroundColor(k,'#3271B9');


    let speed=100;
    const backgroundImgWidth=1920;
    const backgroundImg=[
    k.add([
        k.pos(),
        k.sprite('background'),
        k.scale(),
        k.area(),
    ])
   ,
    k.add([
        k.pos(1920,0),
        k.sprite('background'),
        k.scale(),
        k.area(),
    ])
];
    k.add([
        k.text('Destroy All Enemys Take The Money \n And Fuck Off',{font:'glyphmesss',size:60}),
        k.pos(k.center().x,200),
        k.area(),
        k.anchor('center')
    ])
    k.add([
        k.text('Click To Start The Game',{font:'glyphmesss',size:65}),
        k.pos(k.center().x,k.center().y-100),
        k.color(200,75,87),
        k.area(),
        k.anchor('center')
    ]);

    createButton(k,'Play Game',400,100,210,k.center().y+100,70,'room')

    k.onUpdate(()=>{
        if(backgroundImg[1].pos.x<0){
            backgroundImg[0].moveTo(backgroundImg[1].pos.x+backgroundImgWidth,0)
            backgroundImg.push(backgroundImg.shift());
        }
        backgroundImg[0].move(-speed,0);
        backgroundImg[1].moveTo(backgroundImg[0].pos.x+backgroundImgWidth,0);
    })

}