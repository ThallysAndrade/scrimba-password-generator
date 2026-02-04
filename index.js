let characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const passwordOne = document.getElementById("password-one")
const passwordTwo = document.getElementById("password-two")
const passwordLengthInput = document.getElementById("password-length")
let passwordLimit = 15


function getRandomChar(){
  return characters[Math.floor(Math.random() * characters.length)]
}

function generatePassword() {
  let randomPasswordOne = ''
  let randomPasswordTwo = ''

  for (let i = 0; i < passwordLimit; i++){
    randomPasswordOne += getRandomChar()
    randomPasswordTwo += getRandomChar()
  }

  passwordOne.textContent = randomPasswordOne
  passwordTwo.textContent = randomPasswordTwo

}

function saveLength() {
  const passwordLengthValue = Number(passwordLengthInput.value)

  if (!passwordLengthValue){
    console.log("The password length must be at least 6 characters. Only numbers please.")
  }
  else if (passwordLengthValue < 6) {
    console.log("Invalid number, the password length must be at least 6 characters.")
  } else if (passwordLengthValue > 15){
    console.log("Invalid number, please choose a number between 6 and 15.")
  } else {
    passwordLimit = passwordLengthValue
  }

  passwordLengthInput.value = ""
}