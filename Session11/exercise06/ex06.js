let a;
let b;
let cal;
let result;
do {
  a = Number(prompt("Mời bạn nhập vào số a: "));
  b = Number(prompt("Mời bạn nhập vào số b: "));
  cal = prompt("Mời bạn nhập vào phép tính (+,-,*,/):");
  if (isNaN(a) || isNaN(b)) {
    alert("Vui lòng nhập số hợp lệ");
  } else if (cal === "+") {
    result = a + b;
  } else if (cal === "-") {
    result = a - b;
  } else if (cal === "*") {
    result = a * b;
  } else if (cal === "/") {
    result = b !== 0 ? a / b : "không hợp lệ";
  } else {
    alert("Phép tính không hợp lệ! chỉ nhập (+,-,*,/)");
    result = "không hợp lệ!";
  }
  alert(`${a} ${cal} ${b} = ${result}`);
  var cont = confirm("Bạn có muốn tính tiếp không?");
} while (cont);
