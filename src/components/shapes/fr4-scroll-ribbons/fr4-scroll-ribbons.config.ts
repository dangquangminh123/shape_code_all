import type { IconType } from 'react-icons';
import { FaComments, FaGear, FaDollarSign, FaMagnifyingGlass } from 'react-icons/fa6';

export interface Fr4Step {
  id: string;
  number: string;
  title: string;
  accessibleTitle: string;
  description: string;
  lines: readonly string[];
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
const lorem = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Pellentesque habitant morbi tristique senectus et netus',
  'et malesuada fames ac turpis egestas.',
] as const;

export const FR4_STEPS: readonly Fr4Step[] = [
  {
    id: 'discover', number: '01', title: 'Lorem ipsum',
    accessibleTitle: 'Khám phá ý tưởng',
    description: 'Nghiên cứu cơ hội và trao đổi ý tưởng với đội ngũ.',
    lines: lorem, side: 'left', bannerY: 59, rollY: 23,
    color1: '#ffd331', color2: '#ffca26', roll: '#ffad02',
    iconColor: '#eaaa00', icon: FaComments,
  },
  {
    id: 'organize', number: '02', title: 'Lorem ipsum',
    accessibleTitle: 'Tổ chức vận hành',
    description: 'Kết nối nguồn lực và tối ưu các quy trình.',
    lines: lorem, side: 'right', bannerY: 200, rollY: 164,
    color1: '#ff5369', color2: '#f94760', roll: '#e92e4d',
    iconColor: '#e92c49', icon: FaGear,
  },
  {
    id: 'grow', number: '03', title: 'Lorem ipsum',
    accessibleTitle: 'Tăng trưởng bền vững',
    description: 'Theo dõi tài chính và đo lường hiệu quả.',
    lines: lorem, side: 'left', bannerY: 342, rollY: 307,
    color1: '#76cb44', color2: '#81d452', roll: '#31aa00',
    iconColor: '#31ac00', icon: FaDollarSign,
  },
  {
    id: 'evaluate', number: '04', title: 'Lorem ipsum',
    accessibleTitle: 'Kiểm tra đánh giá',
    description: 'Đánh giá kết quả và xác định những điểm cần cải tiến.',
    lines: lorem, side: 'right', bannerY: 483, rollY: 448,
    color1: '#1697e6', color2: '#1c9ff0', roll: '#0077bf',
    iconColor: '#0074b9', icon: FaMagnifyingGlass,
  },
] as const;
