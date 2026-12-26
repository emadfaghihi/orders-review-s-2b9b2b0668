import '@fontsource-variable/vazirmatn';
import './global.css';

export const metadata = { title: 'سفارش‌ها | پنل عملیات' };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
