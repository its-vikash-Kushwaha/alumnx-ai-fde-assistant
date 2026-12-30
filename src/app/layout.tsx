import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Alumnx Assistant', description: 'AI FDE Talent Hunt project' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
