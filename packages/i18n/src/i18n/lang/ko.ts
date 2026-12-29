import { II18nLang } from '../interface'

export const ko: II18nLang = {
  contextmenu: {
    global: {
      cut: '잘라내기',
      copy: '복사',
      paste: '붙여넣기',
      selectAll: '전체 선택',
      print: '인쇄'
    },
    control: { delete: '컨트롤 삭제' },
    hyperlink: {
      delete: '링크 삭제',
      cancel: '링크 해제',
      edit: '링크 편집'
    },
    image: {
      change: '이미지 변경',
      saveAs: '이미지로 저장',
      textWrap: '텍스트 줄 바꿈',
      textWrapType: {
        embed: '인라인',
        upDown: '위아래',
        surround: '사방',
        floatTop: '텍스트 앞으로',
        floatBottom: '텍스트 뒤로'
      }
    },
    table: {
      insertRowCol: '행/열 삽입',
      insertTopRow: '위에 행 1개 삽입',
      insertBottomRow: '아래에 행 1개 삽입',
      insertLeftCol: '왼쪽에 열 1개 삽입',
      insertRightCol: '오른쪽에 열 1개 삽입',
      deleteRowCol: '행/열 삭제',
      deleteRow: '행 1개 삭제',
      deleteCol: '열 1개 삭제',
      deleteTable: '표 전체 삭제',
      mergeCell: '셀 병합',
      mergeCancelCell: '셀 병합 해제',
      autoFitToContent: '내용에 맞게 표 자동 조정',
      autoFitToPage: '창에 맞게 표 자동 조정',
      verticalAlign: '세로 맞춤',
      verticalAlignTop: '위쪽 맞춤',
      verticalAlignMiddle: '가운데 맞춤',
      verticalAlignBottom: '아래쪽 맞춤',
      border: '표 테두리',
      borderAll: '모든 테두리',
      borderEmpty: '테두리 없음',
      borderDash: '파선 테두리',
      borderExternal: '바깥쪽 테두리',
      borderInternal: '안쪽 테두리',
      borderTd: '셀 테두리',
      borderTdTop: '위쪽 테두리',
      borderTdRight: '오른쪽 테두리',
      borderTdBottom: '아래쪽 테두리',
      borderTdLeft: '왼쪽 테두리',
      borderTdForward: '오른쪽 아래 대각선',
      borderTdBack: '오른쪽 위 대각선'
    }
  },
  datePicker: {
    now: '지금',
    confirm: '확인',
    return: '날짜로 돌아가기',
    timeSelect: '시간 선택',
    weeks: {
      sun: '일',
      mon: '월',
      tue: '화',
      wed: '수',
      thu: '목',
      fri: '금',
      sat: '토'
    },
    year: '년',
    month: '월',
    months: {
      jan: '1월',
      feb: '2월',
      mar: '3월',
      apr: '4월',
      may: '5월',
      jun: '6월',
      jul: '7월',
      aug: '8월',
      sep: '9월',
      oct: '10월',
      nov: '11월',
      dec: '12월'
    },
    hour: '시',
    minute: '분',
    second: '초'
  },
  frame: { header: '머리글', footer: '바닥글' },
  pageBreak: { displayName: '페이지 나누기' },
  zone: {
    headerTip: '두 번 클릭하여 머리글 편집',
    footerTip: '두 번 클릭하여 바닥글 편집'
  },
  accessibility: { selected: '선택: ', input: '입력: ' },
  trace: {
    insert: '삽입된 내용',
    delete: '삭제된 내용',
    author: '작성자',
    time: '시간',
    unknownAuthor: '알 수 없는 작성자'
  },
  validate: {
    required: '필수 입력 항목입니다',
    minLength: '최소 길이는 {min}입니다',
    maxLength: '최대 길이는 {max}입니다',
    pattern: '형식이 올바르지 않습니다',
    invalidNumber: '유효한 숫자를 입력하세요',
    min: '최솟값은 {min}입니다',
    max: '최댓값은 {max}입니다',
    integer: '정수여야 합니다',
    precision: '소수점 이하 최대 {precision}자리까지 입력할 수 있습니다',
    minDate: '날짜는 {date}보다 이를 수 없습니다',
    maxDate: '날짜는 {date}보다 늦을 수 없습니다',
    minChecked: '최소 {count}개 항목을 선택하세요',
    maxChecked: '최대 {count}개 항목까지 선택할 수 있습니다'
  }
}
