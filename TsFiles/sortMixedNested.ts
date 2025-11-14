type Nested = number | Nested[];

function SortMixedNested(arr: Nested[]): Nested[]{
    const nums: number[] = [];
    function collect(a: Nested[]){
        for(const item of a){
            if(Array.isArray(item)) collect(item);
            else nums.push(item);
        }
    }
}