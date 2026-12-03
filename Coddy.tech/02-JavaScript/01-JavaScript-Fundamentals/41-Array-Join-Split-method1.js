let numbers = [1, 2, 3, 4, 5];
let concatinatedNums=numbers.concat(6,7,8);
console.log(concatinatedNums);
let joinedNums=concatinatedNums.join(",");
console.log(joinedNums);
let slicedNums=numbers.slice(0,3);
console.log(slicedNums);
numbers.splice(1,1,99);
console.log(numbers);
