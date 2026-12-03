//     A Task

function countLetter(letter, word) {
  return word.split("").filter((harf) => harf === letter).length;
}

console.log(countLetter("e", "engineer")); // 3