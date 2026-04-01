let a = 10;
let b = 15;

let operators = ["+", "-", "*", "/"];

for (let i = 0; i < operators.length; i++) {
    let operator = operators[i];
    if (operator === "+") {
    console.log(a + b);
    } else if (operator === "-") {
        console.log(a - b);
    } else if (operator === "*") {
        console.log(a * b);
    } else if (operator === "/") {
        console.log(a / b);
    } else {
        console.log("지원하지 않는 연산자 입니다.")
    }
}

console.log("====================")

let score = 88;
let attendance = 75;
let submitted = true;

if (submitted && ((score >= 70 && attendance >=80) || score >=90)) {
    console.log("최종합격");
} else {
    console.log("불합격")
}