// Lớp đối tượng nhân viên
class NhanVien {
  constructor(taiKhoan, hoTen, email, matKhau, ngayLam, luongCB, chucVu, gioLam) {
    this.taiKhoan = taiKhoan;
    this.hoTen = hoTen;
    this.email = email;
    this.matKhau = matKhau;
    this.ngayLam = ngayLam;
    this.luongCB = Number(luongCB);
    this.chucVu = chucVu;
    this.gioLam = Number(gioLam);
    this.tongLuong = this.tinhTongLuong();
    this.loaiNV = this.xepLoai();
  }

  tinhTongLuong() {
    const heSo = { "Giám đốc": 3, "Trưởng phòng": 2, "Nhân viên": 1 };
    return this.luongCB * (heSo[this.chucVu] || 0);
  }

  xepLoai() {
    if (this.gioLam >= 192) return "Xuất sắc";
    if (this.gioLam >= 176) return "Giỏi";
    if (this.gioLam >= 160) return "Khá";
    return "Trung bình";
  }
}
