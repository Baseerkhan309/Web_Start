
const mybutton = document.getElementById("myButton");
const mylebel1 = document.getElementById("label1");
const mylebel2 = document.getElementById("label2");
const mylebel3 = document.getElementById("label3");


const min = 1;
const max = 6;

let randomNum1;
let randomNum2;
let randomNum3;

mybutton.onclick = function(){
    
    randomNum1 =Math.floor(Math.random() * max ) + min ;
    randomNum2 =Math.floor(Math.random() * max ) + min ;
    randomNum3 =Math.floor(Math.random() * max ) + min ;
    
    mylebel1.textContent = randomNum1;
    mylebel2.textContent = randomNum2;
    mylebel3.textContent = randomNum3;

}