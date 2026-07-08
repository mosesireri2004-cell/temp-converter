const celsiusInput = document.querySelector("#celsius");
const kelvinInput = document.querySelector("#kelvin");
const fahrenheitInput = document.querySelector("#fahrenheit");

celsiusInput = addEventListener("input", () => processData(celsiusInput.value, "celsius"));
kelvinInput = addEventListener("input", () => processData(kelvinInput.value, "kelvin"));
fahrenheitInput = addEventListener("input", () => processData(fahrenheitInput.value, "fahrenheit"));

function processData(value, type) {
    if (!value){
        resetInputs();
        return;
    }

    let numValue = Number(value);

    switch (type){
        case "celsius":{
            const kelvin = numValue + 273.15;
            const fahrenheit = (numValue * 9/ 5) + 32;

            fahrenheitInput.value = fahrenheit;
            kelvinInput.value = kelvin; 

            break;
        }
    }
}

function resetInputs(){
    kelvinInput.value = "";
    celsiusInput.value = "";
    fahrenheitInput.value = "";
}