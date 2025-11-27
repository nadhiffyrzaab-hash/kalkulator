var tampilan = document.getElementById("tampilan");
var angkaTombol = document.getElementsByClassName("angka");
var operatorTombol = document.getElementsByClassName("operator");
var samaDenganTombol = document.getElementsByClassName("sama-dengan");
var resetTombol = document.getElementsByClassName("reset");

var angka1 = "";
var angka2 = "";
var operator = "";
var hasilBaru = false;


for (var i = 0; i < angkaTombol.length; i++) {
  angkaTombol[i].addEventListener("click", function () {
    if (hasilBaru) {
      tampilan.value = "";
      hasilBaru = false;
    }
    tampilan.value += this.innerText;
  });
}


for (var i = 0; i < operatorTombol.length; i++) {
  operatorTombol[i].addEventListener("click", function () {
    if (tampilan.value !== "") {
      angka1 = tampilan.value;
      operator = this.innerText;
      tampilan.value += " " + operator + " ";
    }
  });
}


for (var i = 0; i < samaDenganTombol.length; i++) {
  samaDenganTombol[i].addEventListener("click", function () {
    var ekspresi = tampilan.value.replace("x", "*");
    try {
      var hasil = eval(ekspresi);
      tampilan.value = hasil;
      hasilBaru = true;
    } catch (error) {
      tampilan.value = "Error";
    }
  });
}


for (var i = 0; i < resetTombol.length; i++) {
  resetTombol[i].addEventListener("click", function () {
    tampilan.value = "";
    angka1 = "";
    angka2 = "";
    operator = "";
    hasilBaru = false;
  });
}
