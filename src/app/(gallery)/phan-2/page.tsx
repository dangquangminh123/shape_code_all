import HangingCircles from '@/components/shapes/hc4-hanging-circles/HangingCircles';
import Bullseye from '@/components/shapes/bt4-bullseye/Bullseye';
import PaperRolls from '@/components/shapes/pr5-paper-rolls/PaperRolls';
import DartRibbons from '@/components/shapes/da4-dart-ribbons/DartRibbons';
import PencilSteps from '@/components/shapes/pc4-pencil-steps/PencilSteps';
import PersonalSwot from '@/components/shapes/sw4-personal-swot/PersonalSwot';
import Suitcase from '@/components/shapes/sc4-suitcase/Suitcase';
import HangingPapers from '@/components/shapes/hp4-hanging-papers/HangingPapers';
import SwotClover from '@/components/shapes/cl4-swot-clover/SwotClover';
import SixPanelSuitcase from '@/components/shapes/sc6-suitcase/SixPanelSuitcase';

export const metadata = {
  title: 'Phần 2 | Shape Showcase',
  description: 'Bộ sưu tập shape phần 2 gồm các mốc thời gian treo bằng kẹp giấy, bia bắn cung, năm cuộn giấy, mũi tên quấn bốn dải giấy, bút chì bốn màu, SWOT cá nhân, vali bốn ngăn, bốn tờ giấy treo, cỏ bốn lá SWOT và vali sáu ngăn.',
};

export default function PartTwoPage() {
  return (
    <>
      <HangingCircles />
      <Bullseye />
      <PaperRolls />
      <DartRibbons />
      <PencilSteps />
      <PersonalSwot />
      <Suitcase />
      <HangingPapers />
      <SwotClover />
      <SixPanelSuitcase />
    </>
  );
}
