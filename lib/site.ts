export const brand = {
  blue: "#2B00D0",
  orange: "#FD0100",
  offwhite: "#E8F2F7"
} as const;

export type Section = {
  path: string;
  title: string;
  short: string;
  icon: string;
  description: string;
  action?: string;
};

export const sections: Section[] = [
  { path: "/lan-toa", title: "Lan tỏa chiến dịch", short: "Lan tỏa", icon: "◉", description: "Tập điệu nhảy Lướt Chạm theo video mẫu và tạo ảnh đại diện với khung của chiến dịch.", action: "Xem video và tạo ảnh" },
  { path: "/cam-nang", title: "Cẩm nang 2026", short: "Cẩm nang", icon: "▤", description: "Đọc cẩm nang truyền thông, cẩm nang giáo dục và hướng dẫn xử lý khi gặp xâm hại trực tuyến.", action: "Chọn cẩm nang" },
  { path: "/hoat-dong", title: "Các hoạt động hưởng ứng", short: "Hoạt động", icon: "▦", description: "Theo dõi các buổi tuyên truyền và hoạt động của thầy cô, học sinh tại Điện Biên.", action: "Xem hoạt động" },
  { path: "/dao-tao", title: "Đào tạo giảng viên nguồn", short: "Đào tạo", icon: "▣", description: "Xem tài liệu tập huấn cho giáo viên. Bản xem trước chưa mở đăng ký, thi và khảo sát.", action: "Xem tài liệu tập huấn" },
  { path: "/thu-vien", title: "Thư viện truyền thông", short: "Thư viện", icon: "▧", description: "Tìm bộ nhận diện, áp phích, video và hình ảnh để tổ chức hoạt động tại trường.", action: "Mở thư viện" },
  { path: "/an-toan-mang", title: "Góc an toàn mạng", short: "An toàn mạng", icon: "⬡", description: "Nhận biết 5 nhóm nguy cơ trên mạng và tìm hiểu cách xử lý khi gặp tình huống bất an.", action: "Xem hướng dẫn" },
  { path: "/quiz", title: "Đố vui an toàn mạng", short: "Đố vui", icon: "★", description: "Thử sức với câu hỏi an toàn mạng ở hai mức độ. Lượt chơi không dùng để xếp hạng hay trao quà.", action: "Chọn mức độ" },
  { path: "/ho-tro", title: "Kết nối – Hỗ trợ", short: "Hỗ trợ", icon: "♡", description: "Tìm cách liên hệ Tổng đài 111 và các kênh hỗ trợ trẻ em.", action: "Xem kênh hỗ trợ" },
  { path: "/admin", title: "Quản trị – Thống kê", short: "Quản trị", icon: "⚙", description: "Quản lý nội dung, phân quyền và báo cáo dành cho cán bộ được chỉ định." }
];

export const official = {
  brand: "https://drive.google.com/file/d/1YxH59DdnT47DlrTy7lHhZuOi5g4gh94o/view",
  danceTutorial: "https://drive.google.com/file/d/1ggn61ZdzDVEdEs-NhRj47lDvHfxu9ZiU/view",
  danceSample: "https://drive.google.com/file/d/1_1iTf7XVz473Lvxuq7V7xihZyDxUNDUN/view",
  themeSong: "https://drive.google.com/file/d/1XBKkyf1CLjGZOHpsHUEXYmBR7MpElW4h/view",
  frame: "https://drive.google.com/file/d/1eWQ9qwT6f5jaVbz7ZVgT741ampJR-ARG/view",
  mediaHandbook: "https://drive.google.com/file/d/1cluJazwKJj-K6dcquVPI1P0mg5U4Wxll/view",
  educationHandbook: "https://drive.google.com/file/d/1MPsDj2YtVJbjSfqpoz_Ig4j7FFQprIw_/view",
  mediaFolder: "https://drive.google.com/drive/folders/1SD49htlGKr-M0qyKKmRJOq-e9tRh17_j",
  localPhotos: "https://drive.google.com/drive/folders/1lMwM5K4xo7AODSgf2y43_r-05moUOsL8",
  hotline: "https://tongdai111.vn/"
} as const;

export const risks = [
  { title: "Tiếp xúc không an toàn", body: "Cẩn trọng khi người lạ tìm cách làm quen, dụ dỗ, gây áp lực hoặc yêu cầu giữ bí mật." },
  { title: "Nội dung gây tổn thương", body: "Dừng xem nội dung không phù hợp, không chuyển tiếp và tìm người lớn đáng tin cậy." },
  { title: "Bắt nạt trực tuyến", body: "Không đáp trả bằng xúc phạm, sử dụng chức năng báo cáo và tìm hỗ trợ." },
  { title: "Giả mạo và lừa đảo", body: "Không cung cấp mật khẩu, mã xác minh hoặc dữ liệu riêng tư cho người yêu cầu qua tin nhắn." },
  { title: "Nguy cơ từ AI", body: "Hình ảnh, giọng nói và thông tin có thể bị giả mạo. Xác minh qua kênh đáng tin cậy." }
] as const;
