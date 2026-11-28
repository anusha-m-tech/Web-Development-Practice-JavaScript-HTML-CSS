const arr = ["Bob", "Josh", "Alexander", "Rachel", "Jax"];

let newArr=[]; 
for(let i=0;i<arr.length;i++){
    if(arr[i].length >5){
      newArr.push(arr[i]);
    }
}

console.log(newArr);
