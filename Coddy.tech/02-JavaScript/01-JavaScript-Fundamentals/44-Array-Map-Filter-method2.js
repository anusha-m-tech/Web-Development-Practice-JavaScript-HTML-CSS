const numbers = [5, 12, 8, 20, 7, 15];

function transformArray(num){
    let filtered = num.filter(val => val>=10);
    let multiplied = filtered.map(val => val * 2);
    return multiplied;
}
	
console.log(transformArray(numbers));


```
Challenge:
Create a function named transformArray that:
1. Takes an array of numbers as its only argument.
2. Removes all numbers less than 10.
3. Multiplies the remaining numbers by 2.

```