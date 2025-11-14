function Pipe(...fns){
    return function(value){
        let result = value;
        for(let i=0;i<fns.length;i++){
            result = fns[i](result)
        }
        return result;
    };
}
const add5 = x => x + 5;
const multiply3 = x => x * 3;
const piped = Pipe(add5, multiply3);
console.log(piped(5));