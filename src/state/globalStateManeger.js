export const statePropsEnum={
    playerHp:'playerHp',
    playerInZone:'playerInZone',
    door_open:'door_open'
};

 function initStateManeger(){
  const state={
    playerHp:3,
     playerInZone:false,
     door_open:false
  };
    return {
        current(){
        return{...state}
        },
        set(propertie,value){
            state[propertie]=value
        }
    };
};

export const state=initStateManeger();