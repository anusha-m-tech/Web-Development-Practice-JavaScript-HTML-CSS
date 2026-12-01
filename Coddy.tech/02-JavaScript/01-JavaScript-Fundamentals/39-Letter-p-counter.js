let text = prompt("Enter a text: ");
count=0;
for(let char of text){
    if(char.toLowerCase().includes("p")){
      count++;
    }
}
console.log(count);
