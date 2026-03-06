const os = require('os');

const user = os.userInfo();
console.log(user);

// this function returns the system uptime in seconds.

console.log(`The System uptime is ${os.uptime()} seconds`);


//now lets define an object to show more types

const osobject = {
    name : os.type(),
    release : os.release(),
    totalmem : os.totalmem(),
    freemem : os.freemem()
}

console.log(osobject.release);
console.log(osobject);