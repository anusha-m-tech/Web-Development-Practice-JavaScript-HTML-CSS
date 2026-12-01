let text = prompt("Enter a text: ");
const numbers = [0,1,2,3,4,5,6,7,8,9];

function countDigits(str){
  let count = 0;
  for(let char of str){
    if(numbers.includes(parseInt(char))){
         count++;
    }
  }
  return count;
}
console.log(countDigits(text));


```
// Alternative method by me using Number.isNaN:

let text = "hello123world";
function countDigits(str){
  let count=0;
  for(let char of str){
    if(!Number.isNaN(parseInt(char))){
         count++;
    }
  }
  return count;
}
console.log(countDigits(text));


// Solution provided by Coddy.tech using Ascii value comparison:

function countDigits(str) {
    let count = 0;
    for (let char of str) {
        if (char >= '0' && char <= '9') {
            count++;
        }
    }
    return count;
}


```