const {readFile, writeFile} = require('fs');
// console.log("start")
readFile('./content/first.txt','utf-8',(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    const first = result
    readFile('./content/second.txt','utf-8',(err,result)=>{
        if(err){
            console.log(err)
            return
        }
        const second = result;
        writeFile(
            './content/result.txt',
            `Here is the result: ${first}, ${second}`,
            {flag: 'w'},(err,result)=>{
                if(err){
                    console.log(err)
                    return 
                }
                console.log(result)
                // console.log("done with this task")
            }
        )
    })
})

// console.log("starting with the next task")

//------------Asynchronous Code----------------
//------------Non-Blocking Code(this is non-blocking meaning executes one and doesn't wait as it goes to the next one simultaneously)


// const {readFile,writeFile} = require('fs')

// readFile('./content/first.txt',(err,result)=>{
//     if(err){
//         console.log(err)
//         return
//     }
//     const first = result
//     readFile('./content/second.txt',(err,result)=>{
//         if(err){
//             console.log(err)
//             return
//         }
//         const second = result
//     writeFile('./content/result.txt',
//         `Here is the res: ${first}+ "@"+ ${second}`,
//         {flag:'w'},(err,result)=>{
//             if(err){
//                 console.log(err)
//                 return
//             }
//             console.log(result)
//         }
//     )
//     })
// })



// start
// starting with the next task
// done with this task


//you can clearly see here that this code simulatanously will run the other tasks without completing execution of one, thus more advantageous, saves time---async code
