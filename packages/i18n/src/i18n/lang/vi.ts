import { II18nLang } from '../interface'

export const vi: II18nLang = {
  contextmenu: {
    global: {
      cut: 'Cắt',
      copy: 'Sao chép',
      paste: 'Dán',
      selectAll: 'Chọn tất cả',
      print: 'In'
    },
    control: { delete: 'Xóa điều khiển' },
    hyperlink: {
      delete: 'Xóa siêu liên kết',
      cancel: 'Hủy siêu liên kết',
      edit: 'Chỉnh sửa siêu liên kết'
    },
    image: {
      change: 'Thay đổi hình ảnh',
      saveAs: 'Lưu dưới dạng hình ảnh',
      textWrap: 'Bố trí văn bản',
      textWrapType: {
        embed: 'Cùng dòng',
        upDown: 'Trên và dưới',
        surround: 'Bao quanh',
        floatTop: 'Nổi trên văn bản',
        floatBottom: 'Nổi dưới văn bản'
      }
    },
    table: {
      insertRowCol: 'Chèn hàng/cột',
      insertTopRow: 'Chèn 1 hàng phía trên',
      insertBottomRow: 'Chèn 1 hàng phía dưới',
      insertLeftCol: 'Chèn 1 cột bên trái',
      insertRightCol: 'Chèn 1 cột bên phải',
      deleteRowCol: 'Xóa hàng/cột',
      deleteRow: 'Xóa 1 hàng',
      deleteCol: 'Xóa 1 cột',
      deleteTable: 'Xóa toàn bộ bảng',
      mergeCell: 'Gộp ô',
      mergeCancelCell: 'Hủy gộp ô',
      autoFitToContent: 'Tự động điều chỉnh theo nội dung',
      autoFitToPage: 'Tự động điều chỉnh theo cửa sổ',
      verticalAlign: 'Căn dọc',
      verticalAlignTop: 'Căn trên',
      verticalAlignMiddle: 'Căn giữa theo chiều dọc',
      verticalAlignBottom: 'Căn dưới',
      border: 'Đường viền bảng',
      borderAll: 'Tất cả đường viền',
      borderEmpty: 'Không có đường viền',
      borderDash: 'Đường viền nét đứt',
      borderExternal: 'Đường viền ngoài',
      borderInternal: 'Đường viền trong',
      borderTd: 'Đường viền ô',
      borderTdTop: 'Đường viền trên',
      borderTdRight: 'Đường viền phải',
      borderTdBottom: 'Đường viền dưới',
      borderTdLeft: 'Đường viền trái',
      borderTdForward: 'Đường chéo xuống',
      borderTdBack: 'Đường chéo lên'
    }
  },
  datePicker: {
    now: 'Bây giờ',
    confirm: 'Xác nhận',
    return: 'Quay lại ngày',
    timeSelect: 'Chọn giờ',
    weeks: {
      sun: 'CN',
      mon: 'T2',
      tue: 'T3',
      wed: 'T4',
      thu: 'T5',
      fri: 'T6',
      sat: 'T7'
    },
    year: 'Năm',
    month: 'Tháng',
    months: {
      jan: 'Tháng 1',
      feb: 'Tháng 2',
      mar: 'Tháng 3',
      apr: 'Tháng 4',
      may: 'Tháng 5',
      jun: 'Tháng 6',
      jul: 'Tháng 7',
      aug: 'Tháng 8',
      sep: 'Tháng 9',
      oct: 'Tháng 10',
      nov: 'Tháng 11',
      dec: 'Tháng 12'
    },
    hour: 'Giờ',
    minute: 'Phút',
    second: 'Giây'
  },
  frame: { header: 'Đầu trang', footer: 'Chân trang' },
  pageBreak: { displayName: 'Dấu ngắt trang' },
  zone: {
    headerTip: 'Nhấp đúp để chỉnh sửa đầu trang',
    footerTip: 'Nhấp đúp để chỉnh sửa chân trang'
  },
  accessibility: { selected: 'Đã chọn: ', input: 'Nhập: ' },
  trace: {
    insert: 'Nội dung đã chèn',
    delete: 'Nội dung đã xóa',
    author: 'Tác giả',
    time: 'Ngày và giờ',
    unknownAuthor: 'Tác giả không xác định'
  },
  validate: {
    required: 'Trường này là bắt buộc',
    minLength: 'Độ dài tối thiểu là {min}',
    maxLength: 'Độ dài tối đa là {max}',
    pattern: 'Định dạng không đúng',
    invalidNumber: 'Vui lòng nhập số hợp lệ',
    min: 'Giá trị tối thiểu là {min}',
    max: 'Giá trị tối đa là {max}',
    integer: 'Vui lòng nhập số nguyên',
    precision: 'Cho phép tối đa {precision} chữ số thập phân',
    minDate: 'Ngày không được sớm hơn {date}',
    maxDate: 'Ngày không được muộn hơn {date}',
    minChecked: 'Chọn ít nhất {count} mục',
    maxChecked: 'Chọn tối đa {count} mục'
  }
}
