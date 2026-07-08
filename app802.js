const student = {
    firstname: "Sumchai",
    lastname: "Zero",
    age: 18,
    grade: "A",
    info:{
        department: "informationn technology",
        stdid:"101",
    }
};


const { firstname, lastname, age, grade, info:{department, stdid} } = student;
console.log(`Firstname: ${firstname}`);
console.log(`Lastname: ${lastname}`);
console.log(`Age: ${age}`);

console.log(`Department: ${department}`);
console.log(`Student ID: ${stdid}`);

//console.log(`Student name: ${firstname} ${lastname}, Age: ${age}, Grade: ${grade}`);