export function createButton(k,text,width,height,x,y,font_size,scene){
    let play_button_box=k.add([
        k.pos(x,y),   
        k.rect(width,height,{radius:24}),
        k.color(0,0,0),
        k.area(),
        k.anchor('center'),
        k.outline(5, k.Color.fromArray([0,255,255])),
        k.fixed()
            
    ])
    k.add([
    k.text(text,{font:'glyphmesss',size:font_size}),
    k.color(98,200,110),
    k.pos(play_button_box.pos),
    k.anchor('center'),
    k.area(),
    k.fixed()
]);

play_button_box.onClick(()=>k.go(scene))
}