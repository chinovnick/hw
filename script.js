
// let x = 3.14;
// let y =5;
// let z = 9;
// let maximum;
// let minimum;

// x = Math.round(x);
// x = Math.floor(x);
// x = Math.ceil(x);
// x = Math.pow(x, 2);
// x = Math.sqrt(x);
// x = Math.abs(x);
// maximum = Math.max(x, y, z);
// minimum = Math.min(x, y, z);
// x = Math.PI;

// console.log(x);


//1

let f = 1.2;

f = Math.round(f);

console.log(f);

//2

let x = 3.14;
let y =5;
let z = 9;

maximum = Math.max(x, y, z);

console.log(maximum);

//3

let a = 3;
let s = 4;
let d = 5;

minimum = Math.min(a, s, d);

console.log(minimum);

//4

let t = 7;

t = Math.pow(t, 2);

console.log(t);

//5

let k = 9;

k = Math.sqrt(k);

console.log(k);

//6

let i = 8;

i = Math.cbrt(i);

console.log(i);

//7

let p = Number(prompt("first number:"));
let o = Number(prompt("secomd number:"));

let result = Math.pow(p, o);

alert(p + " in power " + o + " = " + result);

//8

var u = Number(prompt("side u:"));
var r = Number(prompt("side r:"));

var diagonal = Math.sqrt(u * u + r * r);

alert("diagonal of rectangle = " + diagonal);

//9

var num1 = Number.parseInt(Math.random()*1); 
alert(num1);

//10

var num2 = Number.parseInt(Math.random()*10); 
alert(num2);

//11

var num3 = Number.parseInt(Math.random()*100); 
alert(num3);

//12

var r = Number(prompt("radious of circle:"));

var area = Math.PI * Math.pow(r, 2);

alert("Area of ​​a circle = " + area);

//13

var v = Number(prompt(Math.abs))
alert(v);

//14

var num4 = (prompt("side of square:"));

var diagonal = num4 * Math.sqrt(2);

alert("diagonal of square = " + diagonal);

//15

var base = Number(prompt("base:"));
var height = Number(prompt("height:"));

var area = 0.5 * base * height;

alert("area of triangle =" + area);
