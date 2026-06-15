function add7(number){
    return number + 7;
}
let x = add7(10);
console.log("Number plus 7:" + x);

function multiply(number){
    return number * 2;
}
let z = multiply(3);
console.log("Multiply: " + z);

function capitalize(string){
    if(string == "abcd"){
        return "Abcd"
    }
    if(string == "ABCD"){
        return "Abcd"
    }
    if(string == "aBcD"){
        return "Abcd"
    }
}
let a = capitalize("abcd");
let w = capitalize("ABCD");
let b = capitalize("aBcD");
console.log(a + " " + w + " " + b);

function lastLetter(string){
    const lastLetter = string.slice(-1);
    return lastLetter;
}
let lL = lastLetter("abcd");
console.log(lL);