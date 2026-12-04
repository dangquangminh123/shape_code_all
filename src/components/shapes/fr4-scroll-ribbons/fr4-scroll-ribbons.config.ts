import type { IconType } from 'react-icons';
import { FaComments, FaGear, FaDollarSign, FaMagnifyingGlass } from 'react-icons/fa6';

export interface Fr4Step {
  id: string;
  number: string;
  title: string;
  accessibleTitle: string;
  description: string;
  lines: readonly string[];
  shortLines: readonly string[];
  side: 'left' | 'right';
  bannerY: number;
  rollY: number;
  color1: string;
  color2: string;
  roll: string;
  iconColor: string;
  icon: IconType;
}

/** All dimensions in the reference 626 × 626 artwork. */
export const FR4_SIZE = 626;

export const FR4_STEPS: readonly Fr4Step[] = [
  {
    id: 'discover', number: '01', title: 'Khởi tạo ý tưởng',
    accessibleTitle: 'Khám phá ý tưởng',
    description: 'Nghiên cứu cơ hội và trao đổi ý tưởng với đội ngũ.',
    lines: [
      "Lắng nghe khách hàng, tìm hiểu nhu cầu.",
      "Xác định cơ hội và vấn đề cần giải quyết.",
      "Phác thảo một hướng đi rõ ràng, khả thi.",
    ],
    shortLines: [
      "Chọn cơ hội phù hợp.",
      "Phác thảo hướng đi mới.",
    ], side: 'left', bannerY: 59, rollY: 23,
    color1: '#ffd331', color2: '#ffca26', roll: '#ffad02',
    iconColor: '#eaaa00', icon: FaComments,
  },
  {
    id: 'organize', number: '02', title: 'Tối ưu vận hành',
    accessibleTitle: 'Tổ chức vận hành',
    description: 'Kết nối nguồn lực và tối ưu các quy trình.',
    lines: [
      "Chuẩn hóa đầu việc, giao đúng người phụ trách.",
      "Phối hợp nhịp nhàng giữa các nhóm thực hiện.",
      "Theo dõi tiến độ ở từng mốc quan trọng.",
    ],
    shortLines: [
      "Phân công rõ trách nhiệm.",
      "Phối hợp và giữ tiến độ.",
    ], side: 'right', bannerY: 200, rollY: 164,
    color1: '#ff5369', color2: '#f94760', roll: '#e92e4d',
    iconColor: '#e92c49', icon: FaGear,
  },
  {
    id: 'grow', number: '03', title: 'Tăng trưởng bền vững',
    accessibleTitle: 'Tăng trưởng bền vững',
    description: 'Theo dõi tài chính và đo lường hiệu quả.',
    lines: [
      "Theo dõi doanh thu, chi phí và nguồn lực.",
      "Tập trung cải tiến những điểm tạo giá trị.",
      "Mở rộng quy mô từ các kết quả đo được.",
    ],
    shortLines: [
      "Theo dõi nguồn lực.",
      "Phát triển từ kết quả.",
    ], side: 'left', bannerY: 342, rollY: 307,
    color1: '#76cb44', color2: '#81d452', roll: '#31aa00',
    iconColor: '#31ac00', icon: FaDollarSign,
  },
  {
    id: 'evaluate', number: '04', title: 'Đánh giá hiệu quả',
    accessibleTitle: 'Kiểm tra đánh giá',
    description: 'Đánh giá kết quả và xác định những điểm cần cải tiến.',
    lines: [
      "So sánh mục tiêu với kết quả đạt được.",
      "Nhận diện điểm mạnh và vấn đề tồn đọng.",
      "Rút kinh nghiệm để làm tốt hơn mỗi ngày.",
    ],
    shortLines: [
      "Đo lường kết quả.",
      "Rút kinh nghiệm cải tiến.",
    ], side: 'right', bannerY: 483, rollY: 448,
    color1: '#1697e6', color2: '#1c9ff0', roll: '#0077bf',
    iconColor: '#0074b9', icon: FaMagnifyingGlass,
  },
] as const;
