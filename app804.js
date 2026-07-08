const original = [1,2,3,];

const clone = [...original];

clone.push(4);

console.log(original);// Output: [1, 2, 3]
console.log(clone);// Output: [1, 2, 3, 4]