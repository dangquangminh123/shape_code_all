import HangingCircles from '@/components/shapes/hc4-hanging-circles/HangingCircles';
import Bullseye from '@/components/shapes/bt4-bullseye/Bullseye';

export const metadata = {
  title: 'Phần 2 | Shape Showcase',
  description: 'Bộ sưu tập shape phần 2 gồm bốn mốc thời gian treo bằng kẹp giấy và bốn bước bắn cung.',
};

export default function PartTwoPage() {
  return (
    <>
      <HangingCircles />
      <Bullseye />
    </>
  );
}
