import type { IconType } from 'react-icons';
import {
  FaCheckDouble,
  FaDroplet,
  FaFlask,
  FaLeaf,
  FaPumpSoap,
  FaShieldHeart,
  FaSpa,
  FaStar,
  FaSun,
  FaWandMagicSparkles,
} from 'react-icons/fa6';

export const CD10_ASSET_BASE = '/assets/shapes/cd10-cosmetic-duo';

export const CD10_MASK_FILES = {
  bottleFrame: 'cd10-bottle-frame-mask.svg',
  pumpHead: 'cd10-pump-head-mask.svg',
  pumpCollar: 'cd10-pump-collar-mask.svg',
  bottleBand01: 'cd10-bottle-band-01-mask.svg',
  bottleBand02: 'cd10-bottle-band-02-mask.svg',
  bottleBand03: 'cd10-bottle-band-03-mask.svg',
  bottleBand04: 'cd10-bottle-band-04-mask.svg',
  bottleBand05: 'cd10-bottle-band-05-mask.svg',
  bottleBand06: 'cd10-bottle-band-06-mask.svg',
  tubeShell: 'cd10-tube-shell-mask.svg',
  tubeCrimps: 'cd10-tube-crimps-mask.svg',
  tubeBand01: 'cd10-tube-band-01-mask.svg',
  tubeBand02: 'cd10-tube-band-02-mask.svg',
  tubeBand03: 'cd10-tube-band-03-mask.svg',
  tubeBand04: 'cd10-tube-band-04-mask.svg',
  tubeCapTop: 'cd10-tube-cap-top-mask.svg',
  tubeCapBottom: 'cd10-tube-cap-bottom-mask.svg',
} as const;

export type Cd10MaskRole = keyof typeof CD10_MASK_FILES;
export type Cd10Masks = Partial<Record<Cd10MaskRole, string>>;

export interface Cd10BottleStep {
  id: string;
  globalIndex: number;
  band: 1 | 2 | 3 | 4 | 5 | 6;
  number: string;
  copyAlign: 'left' | 'right';
  theme: 'dark' | 'crimson' | 'pearl';
  maskRole:
    | 'bottleBand01'
    | 'bottleBand02'
    | 'bottleBand03'
    | 'bottleBand04'
    | 'bottleBand05'
    | 'bottleBand06';
  title: string;
  description: string;
  icon: IconType;
}

export interface Cd10TubeStep {
  id: string;
  globalIndex: number;
  band: 1 | 2 | 3 | 4;
  number: string;
  theme: 'crimson' | 'pearl' | 'dark';
  maskRole: 'tubeBand01' | 'tubeBand02' | 'tubeBand03' | 'tubeBand04';
  title: string;
  description: string;
  icon: IconType;
}

export const CD10_BOTTLE_STEPS: readonly Cd10BottleStep[] = [
  {
    id: 'cd10-bottle-1',
    globalIndex: 0,
    band: 1,
    number: '1',
    copyAlign: 'left',
    theme: 'dark',
    maskRole: 'bottleBand01',
    title: 'LÀM SẠCH SÂU',
    description: 'Loại bỏ bụi mịn nhẹ nhàng và cân bằng độ ẩm bề mặt tự nhiên.',
    icon: FaPumpSoap,
  },
  {
    id: 'cd10-bottle-2',
    globalIndex: 1,
    band: 2,
    number: '2',
    copyAlign: 'right',
    theme: 'crimson',
    maskRole: 'bottleBand02',
    title: 'CẤP ẨM TỨC THÌ',
    description: 'Bổ sung dưỡng chất thẩm thấu sâu nuôi dưỡng cấu trúc mềm mịn.',
    icon: FaDroplet,
  },
  {
    id: 'cd10-bottle-3',
    globalIndex: 2,
    band: 3,
    number: '3',
    copyAlign: 'left',
    theme: 'dark',
    maskRole: 'bottleBand03',
    title: 'TINH CHẤT CÔ ĐẶC',
    description: 'Hoạt chất sinh học phục hồi chuyên sâu và tăng độ đàn hồi.',
    icon: FaFlask,
  },
  {
    id: 'cd10-bottle-4',
    globalIndex: 3,
    band: 4,
    number: '4',
    copyAlign: 'right',
    theme: 'pearl',
    maskRole: 'bottleBand04',
    title: 'CHIẾT XUẤT XANH',
    description: 'Thành phần thảo mộc lành tính làm dịu và tái tạo năng lượng.',
    icon: FaLeaf,
  },
  {
    id: 'cd10-bottle-5',
    globalIndex: 4,
    band: 5,
    number: '5',
    copyAlign: 'left',
    theme: 'dark',
    maskRole: 'bottleBand05',
    title: 'HÀNG RÀO BẢO VỆ',
    description: 'Khóa chặt độ ẩm thiết yếu trước tác động từ môi trường ngoài.',
    icon: FaShieldHeart,
  },
  {
    id: 'cd10-bottle-6',
    globalIndex: 5,
    band: 6,
    number: '6',
    copyAlign: 'right',
    theme: 'crimson',
    maskRole: 'bottleBand06',
    title: 'RẠNG RỠ BỀN LÂU',
    description: 'Duy trì vẻ tươi sáng khỏe khoắn xuyên suốt cả ngày năng động.',
    icon: FaStar,
  },
] as const;

export const CD10_TUBE_STEPS: readonly Cd10TubeStep[] = [
  {
    id: 'cd10-tube-1',
    globalIndex: 6,
    band: 1,
    number: '1',
    theme: 'crimson',
    maskRole: 'tubeBand01',
    title: 'CHUẨN HÓA CÔNG THỨC',
    description: 'Tối ưu tỷ lệ hoạt chất cân bằng an toàn cho mọi quy trình chăm sóc.',
    icon: FaWandMagicSparkles,
  },
  {
    id: 'cd10-tube-2',
    globalIndex: 7,
    band: 2,
    number: '2',
    theme: 'pearl',
    maskRole: 'tubeBand02',
    title: 'KẾT CẤU MỎNG NHẸ',
    description: 'Thấm nhanh tức thì không gây bết dính, tạo cảm giác thư giãn dễ chịu.',
    icon: FaSpa,
  },
  {
    id: 'cd10-tube-3',
    globalIndex: 8,
    band: 3,
    number: '3',
    theme: 'dark',
    maskRole: 'tubeBand03',
    title: 'CHỐNG OXY HÓA',
    description: 'Tăng cường sức đề kháng tự nhiên trước tia UV và căng thẳng đô thị.',
    icon: FaSun,
  },
  {
    id: 'cd10-tube-4',
    globalIndex: 9,
    band: 4,
    number: '4',
    theme: 'crimson',
    maskRole: 'tubeBand04',
    title: 'KIỂM ĐỊNH CHẤT LƯỢNG',
    description: 'Đạt tiêu chuẩn kiểm nghiệm khắt khe đảm bảo hiệu quả đồng nhất.',
    icon: FaCheckDouble,
  },
] as const;
