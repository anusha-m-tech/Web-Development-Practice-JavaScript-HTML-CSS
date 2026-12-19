let arr1 = [10, 20, 30, 40];
let arr2 = [20, 50, 60];

let newArray=[];
for(let i=0;i<arr1.length;i++){
    if(!arr2.includes(arr1[i])){
        newArray.push(arr1[i]);
    }
}
console.log(newArray);



```
Challenge:
Create a program that receives two arrays of numbers as input (given) and prints a new array of all elements that are in the first array but NOT in the second array.

```