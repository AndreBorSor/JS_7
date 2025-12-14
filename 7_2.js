function calculate(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return a / b;
    default:
      return "Неизвестный оператор";
  }
}

const context = {
  a: 2,
  b: 3,
  operator: "+"
};

const result = calculate.apply(context, [2, 3, "h"]);
console.log(result);
