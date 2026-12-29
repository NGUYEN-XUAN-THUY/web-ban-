
import alchemyCover from "../assets/books/alchemy.svg";
import dacNhanTamCover from "../assets/books/dac-nhan-tam.svg";
import sapiensCover from "../assets/books/sapiens.svg";
import hoaVangCover from "../assets/books/hoa-vang.svg";
import deMenCover from "../assets/books/de-men.svg";
import atomicHabitsCover from "../assets/books/atomic-habits.svg";
import cayCamNgotCover from "../assets/books/cay-cam-ngot.svg";
import nghiGiauCover from "../assets/books/nghi-giau.svg";
import cleanCodeCover from "../assets/books/clean-code.svg";
import kiteRunnerCover from "../assets/books/kite-runner.svg";
import tuoiTreCover from "../assets/books/tuoi-tre.svg";
import veDiTuoiThoCover from "../assets/books/ve-di-tuoi-tho.svg";

const books = [
  {
    id: 1,
    name: "Nhà giả kim",
    author: "Paulo Coelho",
    price: 79000,
    oldPrice: 99000,
    category: "Văn học",
    cover: alchemyCover,
    color: "#286052",
    stock: true
  },
  {
    id: 2,
    name: "Đắc nhân tâm",
    author: "Dale Carnegie",
    price: 86000,
    oldPrice: null,
    category: "Kinh tế",
    cover: dacNhanTamCover,
    color: "#b74730",
    stock: true
  },
  {
    id: 3,
    name: "Sapiens",
    author: "Yuval Noah Harari",
    price: 189000,
    oldPrice: 229000,
    category: "Lịch sử",
    cover: sapiensCover,
    color: "#26394f",
    stock: true
  },
  {
    id: 4,
    name: "Tôi thấy hoa vàng trên cỏ xanh",
    author: "Nguyễn Nhật Ánh",
    price: 92000,
    oldPrice: null,
    category: "Văn học",
    cover: hoaVangCover,
    color: "#e3bd3d",
    stock: true
  },
  {
    id: 5,
    name: "Dế Mèn phiêu lưu ký",
    author: "Tô Hoài",
    price: 58000,
    oldPrice: null,
    category: "Thiếu nhi",
    cover: deMenCover,
    color: "#a9c47c",
    stock: true
  },
  {
    id: 6,
    name: "Atomic Habits",
    author: "James Clear",
    price: 149000,
    oldPrice: 179000,
    category: "Kỹ năng sống",
    cover: atomicHabitsCover,
    color: "#e9dfc7",
    stock: true
  },
  {
    id: 7,
    name: "Cây cam ngọt của tôi",
    author: "José Mauro de Vasconcelos",
    price: 108000,
    oldPrice: null,
    category: "Văn học",
    cover: cayCamNgotCover,
    color: "#d98c60",
    stock: false
  },
  {
    id: 8,
    name: "Nghĩ giàu làm giàu",
    author: "Napoleon Hill",
    price: 98000,
    oldPrice: 125000,
    category: "Kinh tế",
    cover: nghiGiauCover,
    color: "#35483b",
    stock: true
  },
  {
    id: 9,
    name: "Clean Code",
    author: "Robert C. Martin",
    price: 265000,
    oldPrice: null,
    category: "Công nghệ",
    cover: cleanCodeCover,
    color: "#20604f",
    stock: true
  },
  {
    id: 10,
    name: "Người đua diều",
    author: "Khaled Hosseini",
    price: 112000,
    oldPrice: null,
    category: "Văn học",
    cover: kiteRunnerCover,
    color: "#8299bd",
    stock: true
  },
  {
    id: 11,
    name: "Tuổi trẻ đáng giá bao nhiêu",
    author: "Rosie Nguyễn",
    price: 76000,
    oldPrice: 90000,
    category: "Kỹ năng sống",
    cover: tuoiTreCover,
    color: "#edc5b5",
    stock: true
  },
  {
    id: 12,
    name: "Cho tôi xin một vé đi tuổi thơ",
    author: "Nguyễn Nhật Ánh",
    price: 84000,
    oldPrice: null,
    category: "Thiếu nhi",
    cover: veDiTuoiThoCover,
    color: "#923d2c",
    stock: true
  }
];

export default books;
