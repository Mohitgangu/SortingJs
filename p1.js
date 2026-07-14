
// create a book data array , with object as each value , name, year, genre, number of pages




// books.sort(customLogic);

// function customLogic(obj1, obj2){
//     if(obj1.pages1 < obj2.pages){
//         return 1
//     } 
//     else {
//         return -1
//     }
// }



// const people = [
//   { name: "Rohan", age: 25, city: "Mumbai" },
//   { name: "Aarav", age: 22, city: "Delhi" },
//   { name: "Kabir", age: 25, city: "Pune" },
//   { name: "Neha", age: 22, city: "Bangalore" },
//   { name: "Zara", age: 30, city: "Kolkata" },
//   { name: "Aditi", age: 30, city: "Hyderabad" }
// ];
// // sort inc based on age if ages are same sort in desc order based on cities.


// console.log(people.sort(customLogic));


// function customLogic(obj1, obj2){
//         if(obj1.age==obj2.age){
//          if(obj1.city >obj2.city){
//             return -1
//         }
//         return 1
//     }

//     if(obj1.age>obj2.age){
//         return 1
//     }
//     else {
//     return -1
//     }
// }





const peopleArr = [
  { name: "Rohan", age: 25, city: "Mumbai", pinCodes: [400001, 400050] },
  { name: "Aarav", age: 22, city: "Delhi", pinCodes: [110001, 110007, 110008] },
  { name: "Kabir", age: 25, city: "Pune", pinCodes: [411001, 411002] },
  { name: "Neha", age: 22, city: "Chennai", pinCodes: [600001, 600020] },
  { name: "Zara", age: 25, city: "Bengaluru", pinCodes: [560001, 560010, 560020] },
  { name: "Isha", age: 22, city: "Kolkata", pinCodes: [700001, 700002] }
];
// Sort the array with the following rules:
// 	1.	Primary:
// Sort by age in ascending order.
// 	2.	Secondary (when age is same):
// Compute the average of pinCodes for each person and sort by this average in ascending order.
// 	3.	Tertiary (when age and average pin both same):
// Sort by name in descending alphabetical order.


peopleArr.sort(customLogic);

function customLogic(obj1,obj2){

    if(obj1.age> obj2.age){
        return 1
    } else if(obj1.age < obj2.age){
        return -1
    }
    else if(obj1.age==obj2.age){
         if(avgofPincode(obj1.pinCodes) > avgofPincode (obj2.pinCodes)){
            return 1
         } else if(avgofPincode(obj1.pinCodes) < avgofPincode (obj2.pinCodes)){
            -1
         }
    } else {
        return obj2.name.localeCompare(obj1.name)
    }
}
console.log(peopleArr)
function avgofPincode(arr){
    let sum=0;

    for(let t of arr){
        sum += arr[t]
    }
 return (sum /arr.length)
}