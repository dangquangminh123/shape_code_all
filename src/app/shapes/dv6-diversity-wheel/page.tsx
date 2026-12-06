import type { Metadata } from 'next';
import Dv6DiversityWheel from '@/components/shapes/dv6-diversity-wheel/Dv6DiversityWheel';

export const metadata: Metadata = {
  title: 'Vòng kết nối sáu sắc màu | Shape Showcase',
  description: 'Sáu hình người bằng dải giấy mở từ phải sang trái trên nền trắng.',
};

export default function DiversityWheelPage() {
  return <Dv6DiversityWheel />;
}
