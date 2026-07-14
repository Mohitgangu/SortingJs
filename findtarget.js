let arr=[6,27, 2, 3, 1, 5]
let n=arr.length
let tar=5;

for(let i=0; i<n; i++){
  let minIdx=i;
  for(let j=i+1; j<n; j++){
    if(arr[j] < arr[minIdx]){
      minIdx=j
    }
  }
  let temp    = arr[i];
  arr[i]      = arr[minIdx];
  arr[minIdx] = temp
  

  }

  for(let i=0; i<n; i++) {
  if(arr[i]==tar){
    console.log(i);
    break
  }
}
  
 