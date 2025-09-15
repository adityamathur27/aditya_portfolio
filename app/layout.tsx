import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Aditya Mathur - Full Stack Developer Portfolio',
  description: 'Full Stack Developer specializing in Java , React, Next.js, Spring Boot and cloud technologies. View my projects, experience, and skills.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'TypeScript', 'AWS', 'Portfolio'],
  authors: [{ name: 'Aditya Mathur' }],
  creator: 'Aditya Mathur',
  metadataBase: new URL('https://adityamathur-portfolio.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://adityamathur-portfolio.com',
    title: 'Aditya Mathur - Full Stack Developer Portfolio',
    description: 'Full Stack Developer specializing in Java ,React, Next.js,Spring Boot, and cloud technologies.',
    siteName: 'Aditya Mathur Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aditya Mathur - Full Stack Developer Portfolio',
    description: 'Full Stack Developer specializing in Java , React, Next.js,Spring Boot, and cloud technologies.',
    creator: '',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}