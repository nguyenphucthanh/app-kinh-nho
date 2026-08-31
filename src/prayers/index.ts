import baCauLay from './3-cau-lay.md?raw'
import namSuMung from './5-su-mung.md?raw'
import namSuSang from './5-su-sang.md?raw'
import namSuThuong from './5-su-thuong.md?raw'
import namSuVui from './5-su-vui.md?raw'
import muoiDieuLuatTNTT from './10-dieu-luat-tntt.md?raw'
import kinhCaiToi7Moi from './cai-toi-7-moi.md?raw'
import cauNguyenChoBenhNhan from './cau-nguyen-cho-benh-nhan.md?raw'
import cauNguyenChoGiaDinh from './cau-nguyen-cho-gia-dinh.md?raw'
import cauNguyenChoMotNguoiBan from './cau-nguyen-cho-mot-nguoi-ban.md?raw'
import cauNguyenKhiBuon from './cau-nguyen-khi-buon.md?raw'
import cauNguyenNhanNgaySinhNhat from './cau-nguyen-nhan-ngay-sinh-nhat.md?raw'
import cauNguyenTaOnKhiVui from './cau-nguyen-ta-on-khi-vui.md?raw'
import cauNguyenTruocKhiDiHoc from './cau-nguyen-truoc-khi-di-hoc.md?raw'
import cauNguyenVoiDucMe from './cau-nguyen-voi-duc-me.md?raw'
import cauNguyenVoiThanhGiuse from './cau-nguyen-voi-thanh-giuse.md?raw'
import cauNguyenVoiThienThanBanMenh from './cau-nguyen-voi-thien-than-ban-menh.md?raw'
import kinh5DieuRanHoiThanh from './kinh-5-dieu-ran-hoi-thanh.md?raw'
import kinh10DieuRan from './kinh-10-dieu-ran.md?raw'
import kinh14Moi from './kinh-14-moi.md?raw'
import kinhAnNanToi from './kinh-an-nan-toi.md?raw'
import kinhCamOn from './kinh-cam-on.md?raw'
import kinhCaoMinh from './kinh-cao-minh.md?raw'
import kinhCay from './kinh-cay.md?raw'
import kinhDangNgay from './kinh-dang-ngay.md?raw'
import kinhDucChuaThanhThan from './kinh-duc-chua-thanh-than.md?raw'
import kinhKinhMung from './kinh-kinh-mung.md?raw'
import kinhLayCha from './kinh-lay-cha.md?raw'
import kinhLayNuVuong from './kinh-lay-nu-vuong.md?raw'
import kinhMen from './kinh-men.md?raw'
import kinhPhoDang from './kinh-pho-dang.md?raw'
import kinhSangDanh from './kinh-sang-danh.md?raw'
import kinhSangSoi from './kinh-sang-soi.md?raw'
import kinhSapMinh from './kinh-sap-minh.md?raw'
import kinhTinKinh from './kinh-tin-kinh.md?raw'
import kinhTin from './kinh-tin.md?raw'
import kinhTrongCay from './kinh-trong-cay.md?raw'
import loiNguyenKhiThucDay from './loi-nguyen-khi-thuc-day.md?raw'
import loiNguyenSauBuaAn from './loi-nguyen-sau-bua-an.md?raw'
import loiNguyenTruocBuaAn from './loi-nguyen-truoc-bua-an.md?raw'
import loiNguyenTruocKhiDiNgu from './loi-nguyen-truoc-khi-di-ngu.md?raw'
import kinhPhucThat8Moi from './phuc-that-8-moi.md?raw'

type PrayerCardInfo = {
  title: string
  content: string
  background?: string
}

export const KinhNguyen: Array<PrayerCardInfo> = [
  {
    title: 'Kinh Đức Chúa Thánh Thần',
    content: kinhDucChuaThanhThan,
    background: 'holy-spirit-1.jpg',
  },
  {
    title: 'Kinh Sáng Soi',
    content: kinhSangSoi,
    background: 'holy-spirit-2.jpg',
  },
  {
    title: 'Kinh Tin',
    content: kinhTin,
    background: 'trinity.jpg',
  },
  {
    title: 'Kinh Cậy',
    content: kinhCay,
    background: 'trinity-2.jpg',
  },
  {
    title: 'Kinh Mến',
    content: kinhMen,
    background: 'under-the-cross.jpg',
  },
  {
    title: 'Kinh Sấp Mình',
    content: kinhSapMinh,
    background: 'adoration.jpg',
  },
  {
    title: 'Kinh Lạy Cha',
    content: kinhLayCha,
    background: 'the-father.jpg',
  },
  {
    title: 'Kinh Kính Mừng',
    content: kinhKinhMung,
    background: 'mary-visit.jpg',
  },
  {
    title: 'Kinh Sáng Danh',
    content: kinhSangDanh,
    background: 'trinity-2.jpg',
  },
  {
    title: 'Kinh Tin Kính',
    content: kinhTinKinh,
    background: 'trinity.jpg',
  },
  {
    title: 'Kinh Cáo Mình',
    content: kinhCaoMinh,
    background: 'TheTearsofStPeterAfterJusepedeRibera17thCentury-web.jpg',
  },
  {
    title: 'Kinh Ăn Năn Tội',
    content: kinhAnNanToi,
    background: 'How-to-Perfect-Contrition.jpg',
  },
  {
    title: 'Kinh Cảm Ơn',
    content: kinhCamOn,
    background: 'trinity-4.jpg',
  },
  {
    title: 'Kinh Lạy Nữ Vương',
    content: kinhLayNuVuong,
    background: 'mary_queen_of_heaven_1952.2.13-web.jpg',
  },
  {
    title: 'Kinh 10 Điều Răn',
    content: kinh10DieuRan,
    background: 'moses-web.jpg',
  },
  {
    title: 'Kinh 5 Điều Răn Hội Thánh',
    content: kinh5DieuRanHoiThanh,
    background: 'saint-peter.jpg',
  },
  {
    title: 'Kinh 14 Mối',
    content: kinh14Moi,
    background: 'the-good-samaritan.jpg',
  },
  {
    title: 'Kinh Cải Tội 7 Mối',
    content: kinhCaiToi7Moi,
    background: 'Cristo_y_la_mujer_adultera-web.jpg',
  },
  {
    title: 'Kinh Phúc Thật 8 Mối',
    content: kinhPhucThat8Moi,
    background: 'jesussermon-web.jpg',
  },
  {
    title: 'Kinh Trông Cậy',
    content: kinhTrongCay,
    background: 'La_Vierge_aux_anges-William_Bouguereau-web.jpg',
  },
  {
    title: '3 Câu Lạy',
    content: baCauLay,
    background: 'holy-family-web.jpg',
  },
  {
    title: 'Kinh Dâng Ngày',
    content: kinhDangNgay,
    background: 'sacred-heart.jpg',
  },
  {
    title: 'Kinh Phó Dâng (Kinh Tối)',
    content: kinhPhoDang,
    background: 'jesus-child.jpg',
  },
]

export const Prayers: Array<PrayerCardInfo> = [
  {
    title: 'Lời Nguyện Trước Bữa Ăn',
    content: loiNguyenTruocBuaAn,
    background: 'prayer-before-meal-web.jpg',
  },
  {
    title: 'Lời Nguyện Sau Bữa Ăn',
    content: loiNguyenSauBuaAn,
    background: '5-breads-2-fishes.jpeg',
  },
  {
    title: 'Lời Nguyện Khi Thức Dậy',
    content: loiNguyenKhiThucDay,
    background: 'morning-web.jpg',
  },
  {
    title: 'Lời Nguyện Trước Khi Đi Ngủ',
    content: loiNguyenTruocKhiDiNgu,
    background: 'bedtime-pray-web.jpg',
  },
  {
    title: 'Cầu Nguyện Cho Gia Đình',
    content: cauNguyenChoGiaDinh,
    background: 'family.jpg',
  },
  {
    title: 'Cầu Nguyện Với Thiên Thần Bản Mệnh',
    content: cauNguyenVoiThienThanBanMenh,
    background: 'guardian-angel.jpg',
  },
  {
    title: 'Cầu Nguyện Trước Khi Đi Học',
    content: cauNguyenTruocKhiDiHoc,
    background: 'Jesus-studying-scripture.jpg',
  },
  {
    title: 'Cầu Nguyện Ta Ơn Khi Vui',
    content: cauNguyenTaOnKhiVui,
    background: 'thien-chua-tim-niem-vui-va-tieng-cuoi.jpg',
  },
  {
    title: 'Cầu Nguyện Khi Buồn',
    content: cauNguyenKhiBuon,
    background: 'gethsemane_carl_bloch.jpg',
  },
  {
    title: 'Cầu Nguyện Cho Một Người Bạn',
    content: cauNguyenChoMotNguoiBan,
    background: 'jesus-and-friends.jpg',
  },
  {
    title: 'Cầu Nguyện Với Đức Mẹ',
    content: cauNguyenVoiDucMe,
    background: 'fatima.jpg',
  },
  {
    title: 'Cầu Nguyện Với Thánh Giuse',
    content: cauNguyenVoiThanhGiuse,
    background: 'saint-joseph.jpg',
  },
  {
    title: 'Cầu Nguyện Cho Bệnh Nhân',
    content: cauNguyenChoBenhNhan,
    background: 'christ-the-healer.jpg',
  },
  {
    title: 'Cầu Nguyện Nhân Ngày Sinh Nhật',
    content: cauNguyenNhanNgaySinhNhat,
    background: 'jesus-holding-baby.jpg',
  },
]

export const VEYM: Array<PrayerCardInfo> = [
  {
    title: '10 Điều Luật Thiếu Nhi Thánh Thể',
    content: muoiDieuLuatTNTT,
    background: 'tntt-web.jpg',
  },
]

export const Rosaries: Array<PrayerCardInfo> = [
  {
    title: 'Mầu Nhiệm Vui',
    content: namSuVui,
    background: 'nativity-web.jpg',
  },
  {
    title: 'Mầu Nhiệm Sáng',
    content: namSuSang,
    background: 'jesussermon-web.jpg',
  },
  {
    title: 'Mầu Nhiệm Thương',
    content: namSuThuong,
    background: 'christ-on-the-cross.jpg',
  },
  {
    title: 'Mầu Nhiệm Mừng',
    content: namSuMung,
    background: 'resurrection.jpg',
  },
]
