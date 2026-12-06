import type { Metadata } from 'next';
import Dv6DiversityWheel from '@/components/shapes/dv6-diversity-wheel/Dv6DiversityWheel';

export const metadata: Metadata = {
  title: 'Vòng kết nối sáu sắc màu | Shape Showcase',
  description: 'Sáu hình người lần lượt xuất hiện, mỗi hình xoay 360° rồi dừng đúng vị trí trên vòng tròn.',
};

export default function DiversityWheelPage() {
  return <Dv6DiversityWheel />;
}
