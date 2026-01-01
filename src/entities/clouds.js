export function makeClouds(k,pos){
    return k.add([
        k.sprite('clouds'),
        k.anchor('center'),
        k.pos(pos),
        k.offscreen(),
        'clouds'
    ])
};