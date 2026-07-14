
let arr=[9,4,1,10,-1,-6]
let n=arr.length

for(let i=0; i<n; i++){
    let minIdx=i;
    for(let j=i+1; j<n; j++){
        if(arr[j] < arr[minIdx]){
            minIdx=j
        }
    }
    let temp    =  arr[i];
    arr[i]      =  arr[minIdx];
    arr[minIdx] =  temp

}
console.log(arr)