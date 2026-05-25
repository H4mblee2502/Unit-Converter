// Automated Metric Converter

const optionSelect = document.getElementById("selectOption"); 
const inputDisplay = document.getElementById("display");
const mySubmit = document.getElementById("submit");
const result = document.getElementById("result");
const Formula = document.getElementById("subText");

mySubmit.onclick = function(){
    let value = Number(inputDisplay.value);

    
    switch (optionSelect.value) {
        case "kg":
            // Converting Input Pounds -> Kilograms
            let kg = value / 2.205;
            result.textContent = `${value} lbs is approximately ${kg.toFixed(1)} kg.`;
            Formula.textContent = "For an approximate result, divide the mass value by 2.205";
            break;
    
        case "lbs":
            // Converting Input Kilograms -> Pounds
            let lbs = value * 2.205;
            result.textContent = `${value} kg is approximately ${lbs.toFixed(1)} lbs.`;
            Formula.textContent = "For an approximate result, multiply the mass value by 2.205";
            break;
            
        default:
            result.textContent = "Please select a valid conversion option.";
            break;
    }
}