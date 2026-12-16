// Mỗi hàm trả về chuỗi lỗi, chuỗi rỗng nghĩa là hợp lệ
function trong(v) { return v.trim() === ""; }

function trongKhoang(v, min, max) {
  const n = Number(v);
  return n >= min && n <= max;
}

function ngayHopLe(v) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);
  if (!m) return false;
  const thang = Number(m[1]), ngay = Number(m[2]), nam = Number(m[3]);
  const d = new Date(nam, thang - 1, ngay);
  return d.getFullYear() === nam && d.getMonth() === thang - 1 && d.getDate() === ngay;
}

const quyTac = {
  tknv: ["tbTKNV", v => /^\d{4,6}$/.test(v) ? "" : "Tài khoản gồm 4 - 6 ký số"],
  name: ["tbTen", v => /^[\p{L}\s]+$/u.test(v.normalize("NFC")) && !trong(v) ? "" : "Họ tên phải là chữ, không để trống"],
  email: ["tbEmail", v => /^[^\s@<>"']+@[^\s@<>"']+\.[A-Za-z]{2,}$/.test(v) ? "" : "Email không đúng định dạng"],
  password: ["tbMatKhau", v => /^(?=.*\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]).{6,10}$/.test(v) ? "" : "Mật khẩu 6 - 10 ký tự, có số, chữ in hoa, ký tự đặc biệt"],
  datepicker: ["tbNgay", v => ngayHopLe(v) ? "" : "Ngày làm theo định dạng mm/dd/yyyy"],
  luongCB: ["tbLuongCB", v => !trong(v) && trongKhoang(v, 1000000, 20000000) ? "" : "Lương từ 1 000 000 đến 20 000 000"],
  chucvu: ["tbChucVu", v => ["Giám đốc", "Trưởng phòng", "Nhân viên"].includes(v) ? "" : "Hãy chọn chức vụ"],
  gioLam: ["tbGiolam", v => !trong(v) && trongKhoang(v, 80, 200) ? "" : "Giờ làm từ 80 đến 200"]
};
