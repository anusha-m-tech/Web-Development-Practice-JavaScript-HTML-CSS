let ingredients = [];

function addItem(item){
    ingredients.push(item);
    console.log(`${item} added to the grocery list.`);
}

function removeItem(item){
  if(!ingredients.includes(item)){
    console.log(`${item} is not in the grocery list.`);
  }
  else{
    const indexOfRemoved = ingredients.indexOf(item);
    ingredients.splice(indexOfRemoved,1);
    console.log(`${item} removed from the grocery list.`);
  }
}

function viewList(){
    if(ingredients.length == 0){
        console.log(`The grocery list is empty.`)
    }
    else{
        console.log("Grocery List: ");
        for(let i=0;i < ingredients.length; i++){
            console.log(`${i+1}. ${ingredients[i]}`);
        }
    }
}

viewList();
addItem("Milk");
addItem("Bread");
addItem("Eggs");
viewList();
removeItem("Bread");
viewList();
removeItem("Cheese");
