// 1)// - string
// - number
// - boolean
// - undefined
// - null
// - any
// 2)
var myName = "Nicola";
var myAge = 25;
var amIStudying = true;
// 3)
var greet = function (name) {
    return "Ciao " + name;
};
console.log(greet(myName));
// 4) Number
// 5)
var calcIVA = function (num) {
    return num - num * 0.22;
};
console.log(calcIVA(100));
// 6)
var concatenate = function (s1, s2) {
    return s1 + s2;
};
console.log(concatenate("cosa?", " PRRR"));
// 7) Serve per attribuire ad un variabile 2 tipi diversi, si scrive:
var mixed = "ciao";
// 8)
var ex8 = 0;
// 10)
var numbers = [1, 2, 3];
var number2 = [1, 2, 3];
// 11)
var ex11 = ["topo", "gi", "gio", 3, 3];
var students = [
    { name: "Nicola", rate: 100 },
    { name: "Franco", rate: 99 },
];
// 17)
var punto = {
    brand: "Fiat",
    wheels: 4,
    seats: 5,
};
