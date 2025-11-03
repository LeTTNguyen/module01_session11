let year;
do {
  year = prompt("Nhập năm cần kiểm tra ");
  if (isNaN(year) || year <= 0) {
    alert("Vui lòng nhập năm hợp lệ!");
    year = null;
  } else if ((year % 4 === 0 && year % 100 != 0) || year % 400 === 0) {
    alert(year + " là năm nhuận");
  } else {
    alert(year + " không phải là năm nhuận");
  }
} while (year === null);
