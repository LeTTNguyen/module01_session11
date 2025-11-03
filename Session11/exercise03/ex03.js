let number = Number(prompt("Nhập vào một số từ 0 đến 9"));
if (isNaN(number) || String(number).trim() === "" || number < 0 || number > 9) {
  alert("Nhập lại! vui lòng chỉ nhập số từ 0 đến 9");
} else {
  switch (number) {
    case 0:
      alert("Số bạn nhập " + number + " đọc là không");
      break;
    case 1:
      alert("Số bạn nhập " + number + " đọc là một");
      break;
    case 2:
      alert("Số bạn nhập " + number + " đọc là hai");
      break;
    case 3:
      alert("Số bạn nhập " + number + " đọc là ba");
      break;
    case 4:
      alert("Số bạn nhập " + number + " đọc là bốn");
      break;
    case 5:
      alert("Số bạn nhập " + number + " đọc là năm");
      break;
    case 6:
      alert("Số bạn nhập " + number + " đọc là sáu");
      break;
    case 7:
      alert("Số bạn nhập " + number + " đọc là bảy");
      break;
    case 8:
      alert("Số bạn nhập " + number + " đọc là tám");
      break;
    case 9:
      alert("Số bạn nhập " + number + " đọc là chín");
      break;
  }
}
