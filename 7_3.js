const users = [
  { name: "Alex", age: 17 },
  { name: "Maria", age: 22 },
  { name: "John", age: 18 },
  { name: "Anna", age: 15 },
  { name: "Peter", age: 30 }
];
const adults = users.filter(user => user.age >= 18);
const names = adults.map(user => user.name);
console.log(adults);
console.log(names);
