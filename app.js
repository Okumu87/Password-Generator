
const button = document.getElementById('generatePassBtn');
const passW1 = document.querySelector('.password1');
const passW2 = document.querySelector('.password2');

const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];



button.addEventListener('click', generatePasswords)


function generatePasswords () {
    let passwordLength = 15; 
    let password1 = '';
    let password2 = '';

    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        let randomIndex1 = Math.floor(Math.random() * characters.length);

        password1 += characters[randomIndex];
        password2 += characters[randomIndex1];
    }

    // Set the generated passwords to the DOM
    passW1.textContent = password1;
    passW2.textContent = password2;

}