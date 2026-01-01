import { k } from "./loader.js";
import { intro } from "./scenes/intro.js";
import { makeMenu } from "./scenes/menu.js";
import { room } from "./scenes/room.js";
 
async function main(){
    const roomData = await (await fetch('../maps/map.json')).json();
    
    k.scene('room', () => {
        room(k, roomData); 
    });
}

main();

k.scene('intro', () => {
    intro(k);
    // addEventListener('click', () => k.go('room'));
});

k.scene('menu',()=>makeMenu(k))

k.go('intro');