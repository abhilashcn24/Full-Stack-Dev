let fruits=["apple","banana", "papaya"];
console.log("initial array ",fruits );
//push
fruits.push("orange");
console.log("pushing orange ",fruits);

//pop
fruits.pop();
console.log(" poping ", fruits);
//shift
fruits.shift();
console.log(" shift ", fruits);
//unshift
fruits.unshift("grapes");
console.log("unshift", fruits);
//concat
// let allfruits=["cherry","pineapple"];
// console.logs 
let hasbanana=fruits.includes("banana");
console.log("after includes banana",hasbanana);
fruits.reverse();
//reverse
console.log("after reverse ", fruits);
//sort()
fruits.sort();
console.log("after sort",fruits);
//reverse sort
fruits.reverse();
console.log("after reverse sort", fruits);