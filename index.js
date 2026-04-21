inputEl = document.querySelector('.input');
buttonEl = document.querySelector('.btn');
lengthInputEl = document.querySelector('.length-input');
symbolsEl = document.querySelector('#symbols');
numberEl = document.querySelector('#number');
lettersEl = document.querySelector('#letters');
onlyNumberEl = document.querySelector('#only-numbers');

const digits = "1234567890";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const lowercaseUppercase = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbersLowercase = "1234567890abcdefghijklmnopqrstuvwxyz";
const all = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

function generatePassword(charset) {
    let randomLetter = [];
    let lengthInput = Number(lengthInputEl.value);
    while (randomLetter.length < lengthInput) {
        randomLetter.push(charset[Math.floor(Math.random() * charset.length)]);
    };
    inputEl.value = randomLetter.join('');
}

onlyNumberEl.addEventListener('change', function () {
    if (onlyNumberEl.checked) {
        lettersEl.checked = false;
        numberEl.checked = false;
    }
});

lettersEl.addEventListener('change', function () {
    if (lettersEl.checked) {
        onlyNumberEl.checked = false;
    }
});

numberEl.addEventListener('change', function () {
    if (numberEl.checked) {
        onlyNumberEl.checked = false;
    }
});

buttonEl.addEventListener('click', function () {
    if (lettersEl.checked && numberEl.checked) {
        generatePassword(all);
    } else if (lettersEl.checked) {
        generatePassword(lowercaseUppercase);
    } else if (onlyNumberEl.checked) {
        generatePassword(digits)
    } else if (numberEl.checked) {
        generatePassword(numbersLowercase);
    } else {
        generatePassword(lowercase);
    }
});


