let arr = [23, 432, 213, 1234, 5555];
let newArr=[];
arr.forEach((num,index) => {
    if(num<50 || num%5==0){
      newArr.push(num);
    }
});
console.log(newArr);
