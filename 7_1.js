function printInfo() {
  console.log(`Name: ${this.name}, Age: ${this.age}`);
}

const person = {
  name: "Alex",
  age: 25
};

printInfo.call(person);
