import { LuCalendarCheck, LuDroplets, LuLayers2, LuShieldCheck, LuSparkles } from 'react-icons/lu';

export const gelSteps = [
  {
    title: 'Làm sạch', lines: ['Rửa mặt dịu nhẹ', 'Thấm khô da'], icon: LuSparkles,
    y: 9, light: '#f56a85', color: '#bd1846', shade: '#8a1238',
  },
  {
    title: 'Cấp ẩm', lines: ['Thoa kem dưỡng', 'khi da còn ẩm'], icon: LuDroplets,
    y: 55, light: '#ffba64', color: '#ca5813', shade: '#8f3308',
  },
  {
    title: 'Khóa ẩm', lines: ['Tán lớp kem mỏng', 'đều khắp mặt'], icon: LuLayers2,
    y: 103, light: '#91d964', color: '#43862a', shade: '#235821',
  },
  {
    title: 'Bảo vệ', lines: ['Dùng kem chống nắng', 'vào ban ngày'], icon: LuShieldCheck,
    y: 151, light: '#65d4ee', color: '#087da7', shade: '#055575',
  },
  {
    title: 'Duy trì', lines: ['Dưỡng ẩm đều đặn', 'mỗi sáng và tối'], icon: LuCalendarCheck,
    y: 200, light: '#f38ee7', color: '#ad319c', shade: '#7d1a75',
  },
] as const;
