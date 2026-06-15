let outputTextArea = document.getElementById("outputTextArea");
let stringInput = document.getElementById("stringInput");
let letterInput = document.getElementById("letterInput");

letterInput.addEventListener("change", () => {
  if (letterInput.value && stringInput.value) {
    let indexes = countLetters(stringInput.value, letterInput.value);
    printArray(indexes, outputTextArea);
  }
});

stringInput.addEventListener("change", () => {
  if (letterInput.value && stringInput.value) {
    let indexes = countLetters(stringInput.value, letterInput.value);
    printArray(indexes, outputTextArea);
  }
});

function countLetters(string, letter) {
  let indexes = [];
  for (let i = 0; i < string.length; ++i) {
    if (string[i] === letter) {
      indexes.push(i);
    }
  }

  return indexes;
}

function printArray(array, outputArea) {
    outputArea.value = `[${array}]`;
}