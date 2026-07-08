const sum = function(a,b) {
    return a+b;
}

const sayHi = (text,name) => {
    return `${text} ${name}`;
};

const student = (name, age) => `Student name: ${name}, Age: ${age}`;

const result = sum(5,10);
console.log(result);

const message = sayHi("Hi","Mr.Meilly");
console.log(message);

const studentresult = student("Sumchai", 20);
console.log(studentresult);