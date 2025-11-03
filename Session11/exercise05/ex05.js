let weight, height;
do {
  weight = parseFloat(prompt("Nhập cân nặng (kg): "));
  height = parseFloat(prompt("Nhập chiều cao (m): "));
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    alert("Vui lòng nhập đúng số hợp lệ!");
  } else {
    let bmi = weight / (height * height);
    let result = "";
    if (bmi < 18.5) {
      result = "Cân nặng thấp (gầy)";
    } else if (bmi < 23) {
      result = "Bình thường";
    } else if (bmi < 25) {
      result = "Thừa cân";
    } else if (bmi < 30) {
      result = "Béo phì độ I";
    } else {
      result = "Béo phì độ II";
    }
    alert(
      "Chỉ số BMI của bạn là: " + bmi.toFixed(2) + "\n Phân loại: " + result
    );
  }
} while (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0);
