const numList = [1, 2, 3, 4, 5];

function doubleOdds(numbers) {
    let newNumbers=[];
    for(let i=0; i<numbers.length; i++){
        if(numbers[i] % 2 != 0){
        newNumbers.push(numbers[i] * 2);
        }
        else{
          newNumbers.push(numbers[i]);
        }
    }
    return(newNumbers);
}

console.log(doubleOdds(numList))


```
alternative changing original array:

const numList = [1, 2, 3, 4, 5];

function doubleOdds(numbers) {
    for(let i=0; i<numbers.length; i++){
        if(numbers[i] % 2 != 0){
        numbers[i] *= 2;
        }
    }
    return(numbers);
}

console.log(doubleOdds(numList));

```