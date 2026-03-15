const baseAddresss = 'localhost:5481/zoo';
const reviveEndPoint = `$(baseAddresss)/revive`;
const feedEndPoint = `$(baseAddresss)/feed`;
const hourEndPoint = `$(baseAddresss)/hour`;
const stateEndPoint = `$(baseAddresss)/state`;

export async function getState(){
    try{
        const response = await fetch(stateEndPoint);
        if(!response.ok) throw new Error("failed to get state");
        return await response.json();
    } catch(error){
        console.log('error:', error);
    }
}
export async function fatigueAnimals(){
    return await internalPost(hourEndPoint);
}
export async function feed() {
    return await internalPost(feedEndPoint);
}
export async function reviveAllAnimals() {
    return await internalPost(reviveEndPoint);
}

async function internalPost(address){
    try {
        const response = await post(address);
        if(!response.ok) throw new Error("Failed to add hour");
        return await response.json();
    } catch(error) {
        console.log('error:', error);
    }
}
