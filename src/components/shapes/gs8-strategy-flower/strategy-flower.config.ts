import {
  FaBullhorn, FaChartColumn, FaEnvelopeOpenText, FaGlobe, FaHandshake,
  FaGears, FaMagnifyingGlassChart, FaSliders,
} from 'react-icons/fa6';

export const steps = [
  {
    title: 'Định hướng', lines: ['Đặt mục tiêu chung', 'Chọn việc ưu tiên'], icon: FaGears,
    color: '#edbd17', tip: '#c39713', ink: '#543b00', note: [288, 18],
  },
  {
    title: 'Khởi động', lines: ['Thống nhất kế hoạch', 'Giao rõ trách nhiệm'], icon: FaBullhorn,
    color: '#e8911b', tip: '#c56c15', ink: '#733514', note: [383, 56],
  },
  {
    title: 'Đo lường', lines: ['Theo dõi chỉ số', 'So sánh kết quả'], icon: FaMagnifyingGlassChart,
    color: '#ca4050', tip: '#a12c3c', ink: '#862639', note: [390, 198],
  },
  {
    title: 'Mở rộng', lines: ['Tìm cơ hội mới', 'Mở rộng thị trường'], icon: FaGlobe,
    color: '#ae5a82', tip: '#854663', ink: '#743a57', note: [384, 271],
  },
  {
    title: 'Tăng trưởng', lines: ['Đầu tư đúng chỗ', 'Đo tác động'], icon: FaChartColumn,
    color: '#089f86', tip: '#087460', ink: '#075f50', note: [152, 300],
  },
  {
    title: 'Kết nối', lines: ['Gắn kết đội ngũ', 'Cùng chia sẻ'], icon: FaHandshake,
    color: '#91985d', tip: '#6f753f', ink: '#4f562a', note: [58, 271],
  },
  {
    title: 'Vận hành', lines: ['Theo dõi tiến độ', 'Gỡ điểm nghẽn'], icon: FaSliders,
    color: '#12a6cb', tip: '#087c95', ink: '#065d74', note: [46, 198],
  },
  {
    title: 'Phản hồi', lines: ['Lắng nghe góp ý', 'Cải tiến cách làm'], icon: FaEnvelopeOpenText,
    color: '#4471bd', tip: '#304d88', ink: '#2b4174', note: [60, 56],
  },
] as const;
