let arr=[10,5,11,16,24]

// // sort desc
//  console.log (arr.sort(customLogic))

//  function customLogic(a,b){
//     if(a>b){
//         return -1
//     }
//     else{
//         return 1
//     }
//  }
//  console.log(customLogic(arr))

// arr.sort((a,b)=>{return b-a })



let strArr= ["apple", "banana","mango", "kiwi"];


strArr.sort((a,b)=> b.localeCompare(a))
console.log(strArr)

// sort desc

// strArr.sort().reverse();

// console.log(strArr.sort(customLogic))

function customLogic(a,b){
    if(a>b){
        return -1;

    }
    else{
        return 1
    }
}


let s1="Ramesh";
let s2= "pankaj"

console.log(s1.localeCompare(s2))

// 1=> left side is bigger

// 0=> both are enqual;

// -1=> right side is bigger


