// function Waterfall(tasks){
//     if(!Array.isArray(tasks)) throw new TypeError("Waterfall expects an array of functions");
//     if(tasks.some(fn => typeof fn !== "function")) throw TypeError("Every task must be a function");
//     // if(tasks.every(fn => typeof fn === 'function')) throw TypeError("Every task must be a function");
//     if(tasks.length === 0){   //if the array is empty
//         return async(...args) => (args.length <=1 ? args[0]: args);
//     }

//     return async function(...args){           // runner,the fn the caller will use to execute the pipeline
//         let res = await tasks[0].apply(this, args);  // task[0] first function in the task array. apply allows the first task to accept multiple inputs.
//         // After first step we only pass one value, the output.
//         for(let i=1; i<tasks.length;i++){
//             res = await tasks[i].call(this, res);
//         }
//         return res;
//     }
// }   


// LEFT - RIGHT
function Waterfall(tasks){
    if(!Array.isArray(tasks)) throw new TypeError("Waterfall expects an array of functions");
    if(tasks.some(fn => typeof fn !== "function")) throw TypeError("Every task must be a function");
    if(tasks.length === 0){
        return (...args) =>(args.length<=1 ? args[0]:args);
    }
    return async function(...args){
        // first tasks receives all tasks
        let result = await tasks[0](...args);

        // Later tasks receive only the previous result
        for(let i=1;i<tasks.length;i++){
            result = await tasks[i](result);
        }
        return result;
    };
}

// RIGHT - LEFT
function waterfallRight(tasks){
    if(!Array.isArray(tasks)) throw new TypeError ("Waterfall expects an array of functions");
    if(tasks.some(fn => typeof fn !== "function")) throw new TypeError("Every task must be a function");
    if(tasks.length === 0){
        return (...args) => (args.length<=1 ? args[0]: args);
    }
    return async function(...args){
        let result = await tasks[tasks.length-1].apply(this,args)

    for(let i=tasks.length-2;i>=0;i--){
        result = await tasks[i].call(this,result);
    }
    return result;
    };
}
const add = async x => x + 2;
const square = async x => x * x;

const wfRight = waterfallRight([add, square]);
wfRight(2).then(res => console.log(res));
