// //40-masala
// function uzunlik(str) {
//   if (str === "") return 0;
//   return 1 + uzunlik(str.slice(1));
// }

// //41-masala
// function bolinsin(x, y) {
//   return x % y === 0;
// }

// //42-masala
// function raqam(str) {
//   return Number(str);
// }

// //43-masala
// function tortYuzi(a, b) {
//   if (a <= 0 || b <= 0) return -1;
//   return a * b;
// }

// //44-masala
// function ismFam(ism, familiya) {
//   return `${familiya}, ${ism}`;
// }

// //45-masala
// function bug(holat) {
//   return holat ? "sad days" : "it's a good day";
// }

// //46-masala
// function tushirMassiv(arr, tushirishSoni) {
//   return arr.slice(tushirishSoni);
// }

// //47-masala
// function ovozlar(ovozObj) {
//   return ovozObj.upvotes - ovozObj.downvotes;
// }

// //48-masala
// function negativ(son) {
//   return 0 - Math.abs(son);
// }

// //49-masala
// function almash(arr) {
//   const natija = [];
//   for (let i = arr.length - 1; i >= 0; i--) {
//     natija.push(arr[i]);
//   }
//   return natija;
// }

// //50-masala
// function kinogaKirish(yosh, otaOna) {
//   return yosh >= 15 || otaOna;
// }

// //51-masala
// function oshir1ga(arr) {
//   return arr.map((x) => x + 1);
// }

// //52-masala
// var ism = "Donyor";
// var familiya = "Olimov";
// var natija = `${ism} ${familiya}`;

// //53-masala
// var holatiYaxshimi = true;
// var holati = holatiYaxshimi ? "yaxshi" : "yaxshi emas";

// //54-masala
// function sozUzunligi(str) {
//   return str.length % 2 === 0;
// }

// //55-masala
// function daraja(x, y) {
//   return x ** y;
// }

// //56-masala
// function songiElement(arr) {
//   return arr[arr.length - 1];
// }

// //57-masala
// function kabisa(yil) {
//   return (yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0;
// }

// //58-masala
// function soz(word) {
//   return word.slice(1);
// }

// //59-masala
// function teskariBool(bool) {
//   return !bool;
// }

// //60-masala
// function juftMiToqmi(son) {
//   return son % 2 === 0 ? "juft" : "toq";
// }

// //61-masala
// function qutilar(qavat) {
//   return qavat * qavat;
// }

// //62-masala
// function arrayToString(arr) {
//   return arr.join("");
// }

// //63-masala
// function birlash(arr1, arr2) {
//   return [...arr1, ...arr2];
// }

// //64-masala
// function topIndex(arr, str) {
//   return arr.indexOf(str);
// }

// //65-masala
// function arrElement(arr, index) {
//   return arr[Math.floor(index)];
// }

// //66-masala
// function namuna(arr) {
//   return arr.reduce((yigindi, x) => yigindi + x, 0);
// }

// //67-masala
// function sozSon(soz) {
//   const lugat = {
//     nol: 0,
//     bir: 1,
//     ikki: 2,
//     uch: 3,
//     "to'rt": 4,
//     besh: 5,
//     olti: 6,
//     yetti: 7,
//     sakkiz: 8,
//     "to'qqiz": 9,
//   };
//   return lugat[soz];
// }

// //68-masala
// function bormi(arr, son) {
//   return arr.includes(son);
// }

// //69-masala
// function sonString(arr) {
//   return arr.map((x) => String(x));
// }

// //70-masala
// function kubikchalar(n) {
//   return 6 * n * n;
// }
