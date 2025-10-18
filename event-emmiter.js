const EventEmitter = require("events");

const myEmitter = new EventEmitter();
//first listener;
myEmitter.on('birthDay', () => {
    console.log('happy birthDay to you');
    
});
myEmitter.emit('birthDay')