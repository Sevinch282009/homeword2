// ==
// if -agar
//else - aks holda

// var a = +prompt("1 dan 10 gaca son kiriting bu yerda siz qimmatbaxo yutuqlar yutib olishingiz mumkin")
// if (a > 10) {
//     a == +prompt("Sanga 1 dan 10gaca son kirt diyilvoti ")
// }
// else if  (a == 7) {
//     alert("Siz 2 xonali uy yutib oldingiz ")
// }
// else if (a == 5){
//     alert("Siz mashina yutib oldingiz!")
// }
// else{
//     alert("Siz yutqazdingiz")
// }


// var number = +prompt("Yoshingizni kiriting")
// var name = prompt("Ismingizni kiriting!")
// if (!isNaN(name)) {
//     name = +prompt("Ismingizni harif bilan kiriting!")
// }

// var n1 = 80
// var n2 = 80 
// var n3 = 90

// if (n1 && n2 && n3 == 80) {
//     console.log("if iwladi"); 
// }
// else{
//     console.log("if iwlamadi ");   
// }



// var n1 = +prompt("1- sonni kiriting")
// var n2 = +prompt("2- sonni kiriting")
// if (n1 > n2 ) {
//     alert(n1 + "katta " + n2+ " dan")
// }
// else if (n1 < n2){
//     alert(n2 + "katta" + n1+ " dan")
// }
// else{
//     if( isNaN(n1) && isNaN(n2)){
//         alert("ikkta qiymat ham son emas!")
//     }
//     else if (isNaN(n1)){
//         alert("1-qiymat son emas")
//     }
//      else if (isNaN(n2)){
//         alert("2-qiymat son emas")
//     }
// }

                        //SINF IWI//
var yosh = prompt("Iltimos yoshingizni raqamda kiriting");
var age = +yosh;
 if (age > 0 && age <= 18) {
  alert("Yoshsiz o'qishingiz kerak :)");
}
 else if (age > 18 && age <= 50) {
  alert("Ishlashingiz kerak !");
}
 else if (age > 50 && age <= 59) {
  alert("Yaqinda pensiyaga chiqasiz");
}
 else if (age > 59 && age <= 100) {
  alert("Pensonerga oxwisiz");
} 
 else if (age > 100 && age <= 150) {
  alert("Joylariz jannatdan bo'lsin :(");
} 
else {
  alert("Nimadur natori ketib qoldi");
}

             //2 UYGA VAZIFA//
var n1 = prompt("1-sonni kiriting");
var n2 = prompt("2-sonni kiriting");
var n3 = prompt("3-sonni kiriting");
 if (n1 > n2 && n1 < n3 || n1 < n2 && n1 > n3){
    alert(n1 + "O'rta qiymat!")
 }
else if(n2 > n1 && n2 < n3 || n2 < n1 && n2 > n3 ){
    alert(n2 + "O'rta qiymat!")
}
 else if(n3 > n2 && n3 < n1 || n3 < n2 && n3 > n1 ){
    alert(n2 + "O'rta qiymat!")
}