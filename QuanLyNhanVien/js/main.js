const KEY = "DSNV";
const $id = id => document.getElementById(id);
const FIELDS = ["tknv", "name", "email", "password", "datepicker", "luongCB", "chucvu", "gioLam"];
let dsnv = docDuLieu();
let tuKhoa = "";
let chieuSapXep = 0; // 0: giữ nguyên, 1: tăng dần, -1: giảm dần

function docDuLieu() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY)) || [];
    // Tạo lại đối tượng để có đủ phương thức
    return data.map(x => new NhanVien(x.taiKhoan, x.hoTen, x.email, x.matKhau, x.ngayLam, x.luongCB, x.chucVu, x.gioLam));
  } catch (e) {
    return [];
  }
}

function luuDuLieu() {
  localStorage.setItem(KEY, JSON.stringify(dsnv));
}

// In bảng, có lọc theo loại nhân viên
function hienThi() {
  const ds = dsnv.filter(nv => nv.loaiNV.toLowerCase().includes(tuKhoa));
  if (chieuSapXep) ds.sort((a, b) => chieuSapXep * (Number(a.taiKhoan) - Number(b.taiKhoan)));
  $id("tableDanhSach").innerHTML = ds.map(nv => `
    <tr>
      <td>${nv.taiKhoan}</td><td>${nv.hoTen}</td><td>${nv.email}</td><td>${nv.ngayLam}</td>
      <td>${nv.chucVu}</td><td>${nv.tongLuong.toLocaleString("vi-VN")}</td><td>${nv.loaiNV}</td>
      <td class="text-nowrap">
        <button class="btn btn-sm btn-warning" data-sua="${nv.taiKhoan}">Sửa</button>
        <button class="btn btn-sm btn-danger" data-xoa="${nv.taiKhoan}">Xóa</button>
      </td>
    </tr>`).join("") || '<tr><td colspan="8">Không có nhân viên nào</td></tr>';
}

function kiemTra(dangSua) {
  let hopLe = true;
  FIELDS.forEach(id => {
    const [tb, check] = quyTac[id];
    const v = $id(id).value;
    let loi = check(v);
    if (id === "tknv" && !dangSua && dsnv.some(nv => nv.taiKhoan === v)) loi = "Tài khoản đã tồn tại";
    $id(tb).textContent = loi;
    if (loi) hopLe = false;
  });
  return hopLe;
}

function layThongTin() {
  const v = FIELDS.map(id => $id(id).value);
  v[1] = v[1].trim().normalize("NFC");
  return new NhanVien(...v);
}

function moForm(nv) {
  $id("tknv").form.reset();
  $("#datepicker").datepicker("setDate", new Date()); // mặc định là hôm nay
  Object.values(quyTac).forEach(([tb]) => $id(tb).textContent = "");
  if (nv) {
    const v = [nv.taiKhoan, nv.hoTen, nv.email, nv.matKhau, nv.ngayLam, nv.luongCB, nv.chucVu, nv.gioLam];
    FIELDS.forEach((id, i) => $id(id).value = v[i]);
  }
  $id("tknv").readOnly = !!nv;
  $id("btnThemNV").hidden = !!nv;
  $id("btnCapNhat").hidden = !nv;
  $id("header-title").textContent = nv ? "Cập nhật nhân viên" : "Thêm nhân viên";
  $("#myModal").modal("show");
}

function luu(dangSua) {
  if (!kiemTra(dangSua)) return;
  const nv = layThongTin();
  if (dangSua) dsnv = dsnv.map(x => x.taiKhoan === nv.taiKhoan ? nv : x);
  else dsnv.push(nv);
  luuDuLieu();
  hienThi();
  $("#myModal").modal("hide");
}

$id("btnThem").onclick = () => moForm();
$id("btnThemNV").onclick = () => luu(false);
$id("btnCapNhat").onclick = () => luu(true);
$id("tknv").form.onsubmit = e => e.preventDefault();

$id("tableDanhSach").onclick = e => {
  const { sua, xoa } = e.target.dataset;
  if (sua) moForm(dsnv.find(nv => nv.taiKhoan === sua));
  if (xoa && confirm("Xóa nhân viên " + xoa + "?")) {
    dsnv = dsnv.filter(nv => nv.taiKhoan !== xoa);
    luuDuLieu();
    hienThi();
  }
};

function timKiem() {
  tuKhoa = $id("searchName").value.trim().normalize("NFC").toLowerCase();
  hienThi();
}
$id("btnTimNV").onclick = timKiem;
$id("searchName").oninput = timKiem;
$id("SapXepTang").onclick = () => { chieuSapXep = 1; $("#SapXepTang").hide(); $("#SapXepGiam").show(); hienThi(); };
$id("SapXepGiam").onclick = () => { chieuSapXep = -1; $("#SapXepGiam").hide(); $("#SapXepTang").show(); hienThi(); };

hienThi();
