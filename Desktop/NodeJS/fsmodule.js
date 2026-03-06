// two very useful methods in node used to read files as well as create files from scarctch
// readFileSync reads files
// writeFileSync creates create a new file if it doesn't exist or overwrie an existing file


const { readFileSync, writeFileSync} = require('fs')
// console.log("start");
const first = readFileSync('./content/first.txt','utf-8')
const second = readFileSync('./content/second.txt','utf-8')

writeFileSync(
    './content/result.txt',
    `Here is the result: ${first}, ${second}`,
    {flag: 'w'}
)

// flag : a => appends (adds to file)
// flag : w => wipes (overwrites the file) 

console.log(first, second);
// console.log("done with this task");
// console.log("starting the next task")

//------------This was Synchronous------------

//---------Blocking Code(executes one, blocks others until execution is completed)--------------------


// start
// done with this task
// starting the next task

// you will get this as the output so if writefilesync takes a long time it will block other possible tasks before it finsihes executing, thus it it sync code
