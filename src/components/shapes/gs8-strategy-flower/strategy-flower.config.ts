import {
  FaBullhorn, FaChartColumn, FaEnvelopeOpenText, FaGlobe, FaHandshake,
  FaLightbulb, FaMagnifyingGlassChart, FaSliders,
} from 'react-icons/fa6';

export const steps = [
  {
    title: 'Định hướng', lines: ['Đặt mục tiêu chung', 'Chọn việc ưu tiên'], icon: FaLightbulb,
    color: '#e6bc20', tip: '#c39713', ink: '#543b00', note: [274, 11],
  },
  {
    title: 'Khởi động', lines: ['Thống nhất kế hoạch', 'Giao rõ trách nhiệm'], icon: FaBullhorn,
    color: '#ea961e', tip: '#c56c15', ink: '#733514', note: [360, 49],
  },
  {
    title: 'Đo lường', lines: ['Theo dõi chỉ số', 'So sánh kết quả'], icon: FaMagnifyingGlassChart,
    color: '#c94054', tip: '#a12c3c', ink: '#862639', note: [370, 161],
  },
  {
    title: 'Mở rộng', lines: ['Tìm cơ hội mới', 'Mở rộng thị trường'], icon: FaGlobe,
    color: '#ab5f87', tip: '#854663', ink: '#743a57', note: [355, 229],
  },
  {
    title: 'Tăng trưởng', lines: ['Đầu tư đúng chỗ', 'Đo tác động'], icon: FaChartColumn,
    color: '#0f997e', tip: '#087460', ink: '#075f50', note: [151, 254],
  },
  {
    title: 'Kết nối', lines: ['Gắn kết đội ngũ', 'Chia sẻ nguồn lực'], icon: FaHandshake,
    color: '#929b5b', tip: '#6f753f', ink: '#4f562a', note: [66, 229],
  },
  {
    title: 'Vận hành', lines: ['Theo dõi tiến độ', 'Gỡ điểm nghẽn'], icon: FaSliders,
    color: '#13a8c4', tip: '#087c95', ink: '#065d74', note: [51, 161],
  },
  {
    title: 'Phản hồi', lines: ['Lắng nghe góp ý', 'Cải tiến cách làm'], icon: FaEnvelopeOpenText,
    color: '#456cb1', tip: '#304d88', ink: '#2b4174', note: [66, 49],
  },
] as const;
