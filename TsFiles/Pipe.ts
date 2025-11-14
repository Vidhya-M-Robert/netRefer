function Pipe(...fns: Function[]){
    return function(value: any){
        let result = value;

        for(let i=0;i< fns.length;i++){
            result = fns[i](result)
      }
      return result;
    }
    
}

const add5 = (x: number) => x + 5;
const multiply3 = (x: number) => x * 3;

const piped = Pipe(add5, multiply3);
// inferred type: (input: number) => number

console.log(piped(5));



// function composeRight(...fns: Function[]){
//     return function(value: any){
//         let result = value;

//     for(let i=fns.length-1;i>=0;i--){
//         result = fns[i](result);
//     }
//     return result;
//     };
// }

// const add5 = (x: number) => x + 5;
// const multiply3 = (x: number) => x * 3;

// const piped = composeRight(add5, multiply3);
// // inferred type: (input: number) => number

// console.log(piped(5));
