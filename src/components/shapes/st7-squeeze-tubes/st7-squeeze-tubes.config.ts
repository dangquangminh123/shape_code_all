/** ST7 / Sample 07 / Independent data layer; React Icons, never emoji. */
export type St7Theme = 'reference' | 'silver-red';
export type St7Row = {
  number: '01' | '02' | '03';
  direction: 'right' | 'left';
  eyebrow: string;
  title: string;
  suffix: string;
  description: string;
};

export const ST7_ROWS: readonly St7Row[] = [
  { number: '01', direction: 'right', eyebrow: 'GEL', title: 'RỬA MẶT', suffix: 'DỊU NHẸ', description: 'Rửa sạch bụi bẩn và dầu thừa sau một ngày dài.' },
  { number: '02', direction: 'left', eyebrow: 'KEM', title: 'DƯỠNG ẨM', suffix: 'MỀM DA', description: 'Giữ ẩm cho da sau khi rửa mặt.' },
  { number: '03', direction: 'right', eyebrow: 'KEM', title: 'CHỐNG NẮNG', suffix: 'MỖI NGÀY', description: 'Bảo vệ da trước tia UV khi ra ngoài.' },
];
