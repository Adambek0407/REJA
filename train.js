//. C Task
function checkContent (aka9, aka0) {
 if (aka9.length === aka0.length) {
  for (let i = 0; i < aka9.length; i++) {
    if (!aka0.includes(aka9[i])) {
      return false
    } else {
      return true
    }
  }
} else{
  return false
}
}

console.log(checkContent ('mashaqqqat', 'qatqashma'))

// //.    B Task
// function countDigits(str) {
//   let count = 0
//   for (let i = 0; i < str.length; i++) {
//      if (/[0-9]/.test(str[i])) {
//       count++
//      }
//   }
//   return count;
// }
// console.log(countDigits("ds2fsd34d5x676d"));



// //     A Task

/* function countLetter(letter, word) {
  return word.split("").filter((harf) => harf === letter).length;
}

console.log(countLetter("e", "engineer")); */  // 3



// NodeJS event loop va Callback functionlar

/* console.log("Jack Ma maslahatlari");
const list = [
  "yaxshi talaba bo'ling",  // 0-20
  "to'g'ri boshliq tanlang va ko'proq xato qiling", // 20-30
  "o'z ustizda ishlashni boshlang", // 30-40
  "siz kuchli bo'lgan narsalarni qiling", // 40-50
  "yoshlarga investitsiya qiling", // 50-60
  "endi dam oling, foydasi yo'q endi", // 60
];

function maslahatBering(a, callback)  {
  if (typeof a !== "number") callback("insert a number", null);
  else if (a <= 20) callback(null, list[0]);
  else if (a > 20 && a <= 30) callback(null, list[1]);
  else if (a > 30 && a <= 40) callback(null, list[2]);
  else if (a > 40 && a <= 50) callback(null, list[3]);
  else if (a > 50 && a <= 60) callback(null, list[4]);
  else {
    setTimeout(function () {
      callback(null, list[5]);
    }, 5000);
  }
}
console.log("passed here 0");
maslahatBering(65, (err, data) => {
  if(err) console.log('ERROR:', err);
console.log("javob:",data);
});
console.log("passed here 1"); */





// Asynchronus functionlar

/* console.log("Jack Ma maslahatlari");
const list = [
  "yaxshi talaba bo'ling",  // 0-20
  "to'g'ri boshliq tanlang va ko'proq xato qiling", // 20-30
  "o'z ustizda ishlashni boshlang", // 30-40
  "siz kuchli bo'lgan narsalarni qiling", // 40-50
  "yoshlarga investitsiya qiling", // 50-60
  "endi dam oling, foydasi yo'q endi", // 60
];

async function maslahatBering(a)  {
  if (typeof a !== "number") throw new Error("insert a number");
  else if (a <= 20) return list[0];
  else if (a > 20 && a <= 30) return list[1];
  else if (a > 30 && a <= 40) return list[2];
  else if (a > 40 && a <= 50) return list[3];
  else if (a > 50 && a <= 60) return list[4];
  else {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
      resolve(list[5]);
    }, 5000);
    });
  }
} */

// call via then/catch
// console.log("passed here 0");
// maslahatBering(65) 
//   .then((data) => {
// console.log("javob:",data);
// })
// .catch((err) => {
//   console.log("ERROR:",err);
// });
// console.log("passed here 1");

// call via asyn/await
/* async function run() {
  let javob = await maslahatBering(25);
  console.log(javob);
  javob = await maslahatBering(70);
   console.log(javob);
  javob = await maslahatBering(41);
}
run();*/