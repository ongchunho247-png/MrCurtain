import './globals.css';
import type { Metadata } from 'next';
import { AppNav } from '@/components/nav/AppNav';

export const metadata: Metadata = {
  title: 'MrCurtain Material Library',
  description: 'Thư viện, tra cứu và spec vật liệu mềm dành cho kiến trúc sư và đơn vị nội thất.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <AppNav />
        {children}
      </body>
    </html>
  );
}
