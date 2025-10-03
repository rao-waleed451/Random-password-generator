const upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase="abcdefghijklmnopqrstuvwxyz";
const number="0123456789";
const special="@#$%^&()_+}{|[]=-"
const length=12;

const big= upperCase[Math.floor(Math.random()*upperCase.length)]
const small=lowerCase[Math.floor(Math.random()*lowerCase.length)]
const numb=number[Math.floor(Math.random()*number.length)]
const specials=special[Math.floor(Math.random()*special.length)]
const sumOfAll = upperCase+lowerCase+number+special
const input=document.querySelector("#Password")
const generateBtn=document.querySelector(".buttone")
const copyBtn=document.querySelector(".copy")

function createPassword(){

    let password="";
    password+=big;
    password+=small;
    while(9>password.length){
          password+=lowerCase[Math.floor(Math.random()*lowerCase.length)]
    }
    password+=numb;
    password+=specials;
    console.log(password)
    while(length>password.length){
         password+= sumOfAll[Math.floor(Math.random()*sumOfAll.length)]
    }
    console.log(password)
    input.value=password

    
}

function copyText(){
    input.select();
    document.execCommand("copy")
}
generateBtn.addEventListener("click",createPassword)
copyBtn.addEventListener("click",copyText)


createPassword()