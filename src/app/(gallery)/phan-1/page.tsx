import ShapeList from './ShapeList';
import EcologyLeaves from '@/components/shapes/el5-ecology-leaves/EcologyLeaves';
import Dh4DressRack from '@/components/shapes/dh4-dress-rack/Dh4DressRack';
import Wb4WaterBottle from '@/components/shapes/wb4-water-bottle/Wb4WaterBottle';
import Sh4SaleHanger from '@/components/shapes/sh4-sale-hanger/Sh4SaleHanger';
import Cg5CreamGel from '@/components/shapes/cg5-cream-gel/Cg5CreamGel';
import Gs8StrategyFlower from '@/components/shapes/gs8-strategy-flower/Gs8StrategyFlower';
import Bc4Briefcase from '@/components/shapes/bc4-briefcase/Bc4Briefcase';
import Dv6DiversityWheel from '@/components/shapes/dv6-diversity-wheel/Dv6DiversityWheel';
import Rc4RolledArrows from '@/components/shapes/rc4-rolled-arrows/Rc4RolledArrows';
import Fr4ScrollRibbons from '@/components/shapes/fr4-scroll-ribbons/Fr4ScrollRibbons';
import Jar6BusinessInfographic from '@/components/shapes/jar6-business-infographic/Jar6BusinessInfographic';
import StepStackDemo from '@/components/shapes/step-stack-demo/StepStackDemo';
import Ar5ArrowRibbonSection from '@/components/shapes/ar5-arrow-ribbon/Ar5ArrowRibbonSection';
import Hfr6HeartwheelSection from '@/components/shapes/hfr6-heartwheel/Hfr6HeartwheelSection';
import Vt4TubeRibbonSection from '@/components/shapes/vt4-tube-ribbon/Vt4TubeRibbonSection';
import Ih8HeartElementsSection from '@/components/shapes/ih8-heart-elements/Ih8HeartElementsSection';
import Sr6StartupRocket from '@/components/shapes/sr6-startup-rocket/Sr6StartupRocket';
import St7SqueezeTubes from '@/components/shapes/st7-squeeze-tubes/St7SqueezeTubes';
import S8fStarflow from '@/components/shapes/s8f-starflow/S8fStarflow';
import D8pDiamondPetals from '@/components/shapes/d8p-diamond-petals/D8pDiamondPetals';
import Ta4TargetArrow from '@/components/shapes/ta4-target-arrow/Ta4TargetArrow';
import Wh9HeartRing from '@/components/shapes/wh9-heart-ring/Wh9HeartRing';
import { Gb5GiftBoxes } from '@/components/shapes/gb5-gift-boxes';
import Pn10PencilRibbon from '@/components/shapes/pn10-pencil-ribbon/Pn10PencilRibbon';
import Cb5Clipboard from '@/components/shapes/cb5-clipboard/Cb5Clipboard';
import Tc5TrophyCups from '@/components/shapes/tc5-trophy-cups/Tc5TrophyCups';
import Pb4PumpBottle from '@/components/shapes/pb4-pump-bottle/Pb4PumpBottle';
import Lm6LevelsMarks from '@/components/shapes/lm6-levels-marks/Lm6LevelsMarks';
import Ls4LadderSteps from '@/components/shapes/ls4-ladder-steps/Ls4LadderSteps';
import Rt6ReverseTimeline from '@/components/shapes/rt6-reverse-timeline/Rt6ReverseTimeline';
import Sq5SqertModel from '@/components/shapes/sq5-sqert-model/Sq5SqertModel';
import Ob3OptionBanners from '@/components/shapes/ob3-option-banners/Ob3OptionBanners';
import Ss5StudySkills from '@/components/shapes/ss5-study-skills/Ss5StudySkills';
import Dt4DualTubes from '@/components/shapes/dt4-dual-tubes/Dt4DualTubes';
import Ec4EcologyPlant from '@/components/shapes/ec4-ecology-plant/Ec4EcologyPlant';
import Tp5TrophyTiers from '@/components/shapes/tp5-trophy-tiers/Tp5TrophyTiers';
import Lb6LightbulbIdeas from '@/components/shapes/lb6-lightbulb-ideas/Lb6LightbulbIdeas';
import Ab4ArcBulb from '@/components/shapes/ab4-arc-bulb/Ab4ArcBulb';
import Ac4ArrowCycle from '@/components/shapes/ac4-arrow-cycle/Ac4ArrowCycle';
import Km6KnowledgeRings from '@/components/shapes/km6-knowledge-rings/Km6KnowledgeRings';
import Cs6SlantedPillars from '@/components/shapes/cs6-slanted-pillars/Cs6SlantedPillars';
import Co3CubeOptions from '@/components/shapes/co3-cube-options/Co3CubeOptions';
import Kc3KnowledgeCapture from '@/components/shapes/kc3-knowledge-capture/Kc3KnowledgeCapture';
import Hb4HangerBanners from '@/components/shapes/hb4-hanger-banners/Hb4HangerBanners';
import Cs5CylinderSteps from '@/components/shapes/cs5-cylinder-steps/Cs5CylinderSteps';
import Cd10CosmeticDuo from '@/components/shapes/cd10-cosmetic-duo/Cd10CosmeticDuo';

// All masks ship with the deployment. Resolve them at build time for the gallery.
export const dynamic = 'force-static';

export const metadata = { title: 'Phần 1 | Shape Showcase' };

export default function PartOnePage() {
  return (
    <ShapeList>
      <StepStackDemo />
      <Ar5ArrowRibbonSection />
      <Hfr6HeartwheelSection />
      <Vt4TubeRibbonSection />
      <Ih8HeartElementsSection />
      <Sr6StartupRocket />
      <St7SqueezeTubes />
      <S8fStarflow theme="reference" />
      <D8pDiamondPetals theme="reference" />
      <Ta4TargetArrow theme="reference" />
      <Wh9HeartRing theme="reference" />
      <Gb5GiftBoxes />
      <Pn10PencilRibbon theme="reference" />
      <Cb5Clipboard />
      <Tc5TrophyCups />
      <Pb4PumpBottle />
      <Lm6LevelsMarks />
      <Ls4LadderSteps />
      <Rt6ReverseTimeline />
      <Sq5SqertModel />
      <Ob3OptionBanners />
      <Ss5StudySkills />
      <Dt4DualTubes />
      <Ec4EcologyPlant />
      <Tp5TrophyTiers />
      <Lb6LightbulbIdeas />
      <Ab4ArcBulb />
      <Ac4ArrowCycle />
      <Km6KnowledgeRings />
      <Cs6SlantedPillars />
      <Co3CubeOptions />
      <Kc3KnowledgeCapture />
      <Hb4HangerBanners />
      <Cs5CylinderSteps />
      <Cd10CosmeticDuo />
      <Jar6BusinessInfographic />
      <Fr4ScrollRibbons />
      <Rc4RolledArrows />
      <Dv6DiversityWheel />
      <Bc4Briefcase />
      <Gs8StrategyFlower />
      <Cg5CreamGel />
      <Sh4SaleHanger />
      <Wb4WaterBottle />
      <Dh4DressRack />
      <EcologyLeaves />
    </ShapeList>
  );
}
