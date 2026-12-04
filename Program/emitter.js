import {EventEmitter} from "events";

const myEmmitter= new EventEmitter();

const farewell = (name)=>{
    console.log(`Goodbye ${name}!`);
}

myEmmitter.on('greeting',(name)=>{
    console.log(`Hello ${name}!`); 
});
myEmmitter.on('welcome',(name)=>{
    console.log(`Welcome, ${name}!, this message will appear only once`); 
});
// myEmmitter.emit('greeting','Ganesh Verma');
// myEmmitter.emit('welcome','Ganesh Verma');
// myEmmitter.emit('welcome','Bijit Singh'); // this will not be printed because the event listener is already executed once

myEmmitter.on('farewell',farewell);
myEmmitter.emit('farewell','Ganesh Verma');
myEmmitter.removeListener('farewell',farewell);
myEmmitter.emit('farewell','Bijit'); // this will not be printed because the event listener is already removed
myEmmitter.removeAllListeners('greeting'); // this will not throw any error because the event listener is already removed
myEmmitter.emit('greeting','BOB'); // this will not be printed because the event listener is already removed