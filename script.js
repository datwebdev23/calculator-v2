let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let themeBtn = document.getElementById("themeBtn");
let historyList = document.getElementById("historyList");

let currentInput = "";

function updateDisplay(){
    if(currentInput === ""){
        display.value = "0";
    }
    else{
        display.value = currentInput;
    }
}

function addHistory(expression, answer){
    let li = document.createElement("li");

    li.textContent = expression + " = " + answer;

    historyList.appendChild(li);
}

function calculateResult(){
    try{
        let expression = currentInput
            .replaceAll("×", "*")
            .replaceAll("÷", "/");

        let answer = eval(expression);

        addHistory(currentInput, answer);

        display.value = answer;
        currentInput = String(answer);
    }
    catch{
        display.value = "Error";
        currentInput = "";
    }
}

function handleInput(value){
    let operators = ["+", "-", "×", "÷"];
    let lastChar = currentInput[currentInput.length - 1];

    if(value === "C"){
        currentInput = "";
        updateDisplay();
    }

    else if(value === "DEL"){
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    }

    else if(value === "="){
        if(currentInput === ""){
            return;
        }

        calculateResult();
    }

    else{
        if(currentInput === "" && operators.includes(value)){
            return;
        }

        if(operators.includes(lastChar) && operators.includes(value)){
            return;
        }

        currentInput += value;
        updateDisplay();
    }
}

buttons.forEach(function(button){
    button.addEventListener("click", function(){
        let value = button.textContent.trim();

        if(value === "🌙 Dark Mode" || value === "☀️ Light Mode"){
            return;
        }

        handleInput(value);
    });
});

document.addEventListener("keydown", function(event){
    let key = event.key;

    if("0123456789+-*/.".includes(key)){
        let value = key;

        if(value === "*"){
            value = "×";
        }

        if(value === "/"){
            value = "÷";
        }

        handleInput(value);
    }

    else if(key === "Enter"){
        handleInput("=");
    }

    else if(key === "Backspace"){
        handleInput("DEL");
    }

    else if(key === "Escape"){
        handleInput("C");
    }
});

themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️ Light Mode";
    }
    else{
        themeBtn.textContent = "🌙 Dark Mode";
    }
});