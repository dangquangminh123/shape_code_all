import { FaEarthAsia, FaHandHoldingDroplet, FaLeaf, FaRecycle } from 'react-icons/fa6';

export const waterSteps = [
  {
    y: 131, side: 'left', dropX: 91, title: ['TIẾT', 'KIỆM'],
    lines: ['Lấy vừa đủ', 'cho mỗi lần', 'sử dụng.'],
    color: '#59b4d1', light: '#8ed2e7', shade: '#2d7d9c', icon: FaLeaf, reveal: 2550,
  },
  {
    y: 317, side: 'right', dropX: 1246, title: ['GIỮ', 'SẠCH'],
    lines: ['Giữ sông hồ', 'sạch rác và', 'dầu thải.'],
    color: '#249ec3', light: '#58c2db', shade: '#13678a', icon: FaHandHoldingDroplet, reveal: 1960,
  },
  {
    y: 503, side: 'left', dropX: 91, title: ['DÙNG', 'LẠI'],
    lines: ['Hứng nước', 'mưa để', 'tưới cây.'],
    color: '#286f91', light: '#4b98b8', shade: '#134366', icon: FaRecycle, reveal: 1380,
  },
  {
    y: 689, side: 'right', dropX: 1230, title: ['BẢO', 'VỆ'],
    lines: ['Giữ nước sạch', 'cho hôm nay', 'và mai sau.'],
    color: '#092c54', light: '#225882', shade: '#041630', icon: FaEarthAsia, reveal: 800,
  },
] as const;
