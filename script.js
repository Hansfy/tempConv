let result = document.getElementById("result");

document.getElementById("submitButton").onclick = function (event) {
  event.preventDefault();
  let tempInput = parseFloat(document.getElementById("tempInput").value);
  let fromUnit = document.getElementById("fromUnitSelect").value;
  let toUnit = document.getElementById("toUnitSelect").value;

  result.textContent = convertTemp(tempInput, fromUnit, toUnit);
};

function convertTemp(value, from, to) {
  // Ubah ke Celsius dulu
  let celsius;
  switch (from) {
    case "celsius":
      celsius = value;
      break;
    case "fahrenheit":
      celsius = ((value - 32) * 5) / 9;
      break;
    case "kelvin":
      celsius = value - 273.15;
      break;
    default:
      return "Invalid unit";
  }

  // Dari Celsius ke target
  switch (to) {
    case "celsius":
      return celsius;
    case "fahrenheit":
      return (celsius * 9) / 5 + 32;
    case "kelvin":
      return celsius + 273.15;
    default:
      return "Invalid unit";
  }
}
