let str = "javascript";
const vowels = ["a","e","i","o","u"];

function countVowels(str) {
  let count=0;
  let word = str.toLowerCase();
  for(const char of word){
    if(vowels.includes(char)){
      count++;
    }
  }  
  return count;
}
console.log(countVowels(str));
