import type { Metadata } from 'next';
import Sh4SaleHanger from '@/components/shapes/sh4-sale-hanger/Sh4SaleHanger';

export const metadata: Metadata = {
  title: 'Móc treo bốn túi SALE | Shape Showcase',
  description: 'Móc xoay vào rồi mở ra phía trên bốn túi SALE đung đưa nhẹ.',
};

export default function SaleHangerPage() {
  return <Sh4SaleHanger />;
}
