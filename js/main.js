// Bài 1 - Tính tiền lương nhân viên
document.getElementById("btnLuong").onclick = function () {
  var luongMotNgay = 100000;

  var soNgayLam = Number(document.getElementById("soNgayLam").value);

  var tongLuong = luongMotNgay * soNgayLam;

  document.getElementById("ketQuaLuong").innerHTML =
    "Tiền lương: " + new Intl.NumberFormat("vi-VN").format(tongLuong) + " VND";
};

// Bài 2 - Tính giá trị trung bình
document.getElementById("btnTB").onclick = function () {
  var so1 = Number(document.getElementById("so1").value);

  var so2 = Number(document.getElementById("so2").value);

  var so3 = Number(document.getElementById("so3").value);

  var so4 = Number(document.getElementById("so4").value);

  var so5 = Number(document.getElementById("so5").value);

  var trungBinh = (so1 + so2 + so3 + so4 + so5) / 5;

  document.getElementById("ketQuaTB").innerHTML =
    "Giá trị trung bình: " + trungBinh;
};

// Bài 3 - Quy đổi tiền
document.getElementById("btnQuyDoi").onclick = function () {
  var usd = Number(document.getElementById("usd").value);

  var vnd = usd * 23500;

  document.getElementById("ketQuaUSD").innerHTML =
    new Intl.NumberFormat("vi-VN").format(vnd) + " VND";
};

// Bài 4 - Hình chữ nhật
document.getElementById("btnHCN").onclick = function () {
  var dai = Number(document.getElementById("chieuDai").value);

  var rong = Number(document.getElementById("chieuRong").value);

  var dienTich = dai * rong;

  var chuVi = (dai + rong) * 2;

  document.getElementById("ketQuaHCN").innerHTML =
    "Diện tích: " + dienTich + "<br>Chu vi: " + chuVi;
};

// Bài 5 - Tổng 2 ký số
document.getElementById("btnTong").onclick = function () {
  var so = Number(document.getElementById("soHaiChuSo").value);

  var hangDonVi = so % 10;

  var hangChuc = Math.floor(so / 10);

  var tong = hangChuc + hangDonVi;

  document.getElementById("ketQuaTong").innerHTML = "Tổng 2 ký số: " + tong;
};
