const passwordBox=document.getElementById("Password")
const length=12;
const upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase="abcdefghijklmnopqrstuvwxyz";
const number="0123456789"
const symbols="@#&%^$*()_+~|}{[]></-=";
const button=document.querySelector(".buttone")
const copy=document.querySelector(".copy")

const allchars=upperCase+lowerCase+number+symbols

let capital=upperCase[Math.floor(Math.random()*upperCase.length)]
let small=lowerCase[Math.floor(Math.random()*lowerCase.length)]
let numb=number[Math.floor(Math.random()*number.length)]
let symbol=symbols[Math.floor(Math.random()*symbols.length)]
console.log(capital)
passwordBox.value=""

function createPassword(){
    let Password="";
    Password+=capital
    Password+=small
    Password+=numb
    Password+=symbol
    while(length>Password.length){
        Password+=allchars[Math.floor(Math.random()*allchars.length)]
    }
    console.log(Password)
    passwordBox.value=Password
    // passwordBox.value=""

}
createPassword()
button.addEventListener("click",createPassword)

function copyPassword(){
    
   navigator.clipboard.writeText(passwordBox.value);
}
copy.addEventListener("click",copyPassword)