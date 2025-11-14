function Waterfall(tasks: Array<Function>){
    if(!Array.isArray(tasks)) throw new TypeError("Waterfall expects an array of functions");
    if(tasks.some(fn => typeof fn !== "function")) throw TypeError("Every task must be a function");
    if(tasks.length === 0){
        return (...args: any) =>(args.length<=1 ? args[0]:args);
    }
    return async function(...args: any){
        // first tasks receives all tasks
        let result = await (tasks[0] as Function)(...args);

        // Later tasks receive only the previous result
        for(let i=1;i<tasks.length;i++){
            result = await (tasks[i] as Function)(result);
        }
        return result;
    };
}
const add = async (x: number) => x + 2;
const square = async (x: number)=> x * x;
Waterfall([add, square])(2).then(result => {
    console.log(result);
})
