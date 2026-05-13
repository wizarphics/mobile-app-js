// ( argument1, argument2 )
// ()

// new Function()

const a = 4;
const sum = (a, b) => {
    a = 3;
    b = 6;
    return a + b;
};
console.log(sum(a, 2));

[].filter(sum)