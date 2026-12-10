import type { Metadata } from 'next';
import Sh4SaleHanger from '@/components/shapes/sh4-sale-hanger/Sh4SaleHanger';

export const metadata: Metadata = {
  title: 'Móc treo bốn túi SALE | Shape Showcase',
  description: 'Khung tam giác và thanh ngang xoay vào rồi mở ra cùng bốn túi SALE đung đưa nhẹ.',
};

export default function SaleHangerPage() {
  return <Sh4SaleHanger />;
}
