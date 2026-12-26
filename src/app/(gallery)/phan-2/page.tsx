import HangingCircles from '@/components/shapes/hc4-hanging-circles/HangingCircles';
import Bullseye from '@/components/shapes/bt4-bullseye/Bullseye';
import PaperRolls from '@/components/shapes/pr5-paper-rolls/PaperRolls';

export const metadata = {
  title: 'Phần 2 | Shape Showcase',
  description: 'Bộ sưu tập shape phần 2 gồm các mốc thời gian treo bằng kẹp giấy, bia bắn cung và năm cuộn giấy.',
};

export default function PartTwoPage() {
  return (
    <>
      <HangingCircles />
      <Bullseye />
      <PaperRolls />
    </>
  );
}
