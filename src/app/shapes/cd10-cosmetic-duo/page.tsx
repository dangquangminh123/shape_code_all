import Cd10CosmeticDuo from '@/components/shapes/cd10-cosmetic-duo/Cd10CosmeticDuo';
import {
  CD10_ASSET_BASE,
  CD10_MASK_FILES,
  type Cd10MaskRole,
  type Cd10Masks,
} from '@/components/shapes/cd10-cosmetic-duo/cd10-cosmetic-duo.config';

export const metadata = {
  title: 'CD10 — Cosmetic Bottle & Squeeze Tube Duo | Shape Showcase',
  description:
    'Bộ đôi infographic chai vòi nhấn 6 dải chéo và tuýp mỹ phẩm 4 bước sử dụng 17 lớp CSS SVG mask nguyên bản.',
};

export default function Cd10CosmeticDuoPage() {
  const masks: Cd10Masks = {};
  (Object.keys(CD10_MASK_FILES) as Cd10MaskRole[]).forEach((role) => {
    masks[role] = `${CD10_ASSET_BASE}/${CD10_MASK_FILES[role]}`;
  });

  return <Cd10CosmeticDuo masks={masks} />;
}
