const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let randomIndexOne = 0
let firstPassword = document.getElementById("rec95")
let secondPassword = document.getElementById("rec96")
let passwordLilmit = 15
let firstPasswordValue = ""
let secondPasswordValue = ""


function generatePassword()
{
    firstPasswordValue = ""
    secondPasswordValue = ""
    
    for(let i=0; i<=passwordLilmit; i++)
    {
    let randomIndexOne = Math.floor( Math.random() * characters.length )    
    firstPasswordValue += characters[randomIndexOne]
    //console.log(firstPasswordValue)
    }

    for(let i=0; i<=passwordLilmit; i++)
    {
    let randomIndexOne = Math.floor( Math.random() * characters.length )    
    secondPasswordValue += characters[randomIndexOne]
    //console.log(firstPasswordValue)
    }
    
firstPassword.textContent = firstPasswordValue
secondPassword.textContent = secondPasswordValue
}