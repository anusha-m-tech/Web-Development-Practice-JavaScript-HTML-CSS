arr=[10, 20, 30, 40, 50, 60];
let midNum = Math.floor(arr.length/2);
let midArr = [];

if(arr.length % 2 == 0){
  midArr = arr.slice(midNum-1,midNum+1);
}
else{
  midArr = arr.slice(midNum-1,midNum+2);

}
console.log(midArr);