const prices = [50, 30, 15, 40, 25];
const items = ["Shoes",  "Hat",  "Socks",  "Jacket",  "Gloves"];
const budget = 25;

function analyzeBudget(prices, items, budget) {
  let affordableItems = [];
  let count=items.length;
  let totalBudget = 0;

  prices.forEach((price,index) =>{
    if(price <= budget){
      affordableItems.push(items[index]);
      count--;
      totalBudget+=price;
    }
  });
  
  console.log(`Affordable items: ${affordableItems.join(",")}`);
  console.log(`Total budget needed: ${totalBudget}`);
  console.log(`Items out of budget: ${count}`);
}

analyzeBudget(prices, items, budget);