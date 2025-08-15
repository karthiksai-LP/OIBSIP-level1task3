function convertTemperature() {
  const degrees = parseFloat(document.getElementById("degrees").value);
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const resultDiv = document.getElementById("result");

  if (isNaN(degrees)) {
    resultDiv.textContent = "Please enter a valid number!";
    return;
  }

  let celsiusTemp;

  // First, convert input to Celsius
  if (from === "Celsius") {
    celsiusTemp = degrees;
  } else if (from === "Fahrenheit") {
    celsiusTemp = (degrees - 32) * 5/9;
  } else if (from === "Kelvin") {
    celsiusTemp = degrees - 273.15;
  }

  let convertedTemp;

  // Then, convert Celsius to target unit
  if (to === "Celsius") {
    convertedTemp = celsiusTemp;
  } else if (to === "Fahrenheit") {
    convertedTemp = (celsiusTemp * 9/5) + 32;
  } else if (to === "Kelvin") {
    convertedTemp = celsiusTemp + 273.15;
  }

  resultDiv.textContent = `Result: ${convertedTemp.toFixed(4)} °${to[0]}`;
}