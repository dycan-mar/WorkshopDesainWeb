function hitung(op) {
  const angka1 = parseInt(document.querySelector("#angka1").value);
  const angka2 = parseInt(document.querySelector("#angka2").value);
  const elHasil = document.querySelector("#hasil");
  let hasil;

  switch (op) {
    case "+":
      hasil = angka1 + angka2;
      break;
    case "-":
      hasil = angka1 - angka2;
      break;
    case "*":
      hasil = angka1 * angka2;
      break;
    case "/":
      if (angka2 === 0) {
        elHasil.innerHTML = "tidak bisa dibagi 0";
        return;
      }
      hasil = angka1 / angka2;
      break;
  }
  elHasil.innerHTML=hasil
}

function reset(){
    document.querySelector("#angka1").value=""
    document.querySelector("#angka2").value=""
    document.querySelector("#hasil").innerHTML="0"
}