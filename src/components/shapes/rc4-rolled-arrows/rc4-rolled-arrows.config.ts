import type { IconType } from 'react-icons';
import { FiMail, FiSmartphone, FiMonitor, FiMapPin } from 'react-icons/fi';

export interface Rc4Step {
  id: string;
  letter: string;
  subtitle: string;
  title: string;
  lines: readonly string[];
  shortLines: readonly string[];
  description: string;
  y: number;
  colors: { base: string; bright: string; dark: string; gleam: string };
  icon: IconType;
}

export const RC4_STEPS: readonly Rc4Step[] = [
  {
    id: 'discover', letter: 'A', subtitle: 'Khám phá', title: 'Gieo mầm ý tưởng',
    lines: ['Lắng nghe nhu cầu của khách hàng.', 'Tìm kiếm cơ hội và hướng đi phù hợp.', 'Xây nền tảng cho bước phát triển.'],
    shortLines: ['Lắng nghe nhu cầu.', 'Khám phá cơ hội mới.'],
    description: 'Lắng nghe khách hàng, khám phá cơ hội và khơi nguồn ý tưởng.',
    y: 72, colors: {base:'#0071aa',bright:'#079cda',dark:'#004d82',gleam:'#52d9ff'},
    icon: FiMail,
  },
  {
    id: 'plan', letter: 'B', subtitle: 'Kế hoạch', title: 'Thiết kế hành trình',
    lines: ['Xác định mục tiêu và thời hạn.', 'Sắp xếp nguồn lực thật rõ ràng.', 'Lập lộ trình theo từng cột mốc.'],
    shortLines: ['Xác định mục tiêu.', 'Sắp xếp từng cột mốc.'],
    description: 'Lập kế hoạch rõ ràng và bố trí nguồn lực theo từng giai đoạn.',
    y: 286, colors: {base:'#ed8720',bright:'#ffae45',dark:'#b65d00',gleam:'#ffe0a5'},
    icon: FiSmartphone,
  },
  {
    id: 'execute', letter: 'C', subtitle: 'Triển khai', title: 'Biến ý tưởng thành hình',
    lines: ['Kết nối đội ngũ cùng triển khai.', 'Bám sát tiến độ trong kế hoạch.', 'Điều chỉnh nhanh khi có phản hồi.'],
    shortLines: ['Kết nối đội ngũ.', 'Thực hiện đúng tiến độ.'],
    description: 'Triển khai công việc, theo dõi tiến độ và thích ứng với phản hồi.',
    y: 500, colors: {base:'#dc262a',bright:'#ff4c54',dark:'#a60c11',gleam:'#ff9aa0'},
    icon: FiMonitor,
  },
  {
    id: 'measure', letter: 'D', subtitle: 'Kết quả', title: 'Đo lường và bứt phá',
    lines: ['So sánh mục tiêu với kết quả.', 'Đo lường hiệu quả từng giai đoạn.', 'Tối ưu để tạo giá trị lâu dài.'],
    shortLines: ['Đo lường kết quả.', 'Tiếp tục cải thiện.'],
    description: 'Đánh giá kết quả và cải tiến để phát triển bền vững.',
    y: 714, colors: {base:'#8b1a67',bright:'#b5288c',dark:'#661048',gleam:'#ea72cb'},
    icon: FiMapPin,
  },
];
