export const metadata = {
  metadataBase: new URL('https://www.moartform.com'),
  applicationName: 'Moartform',
  icons: { icon: '/images/Logo%2003%20copy.png' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
};
export const viewport = { themeColor: '#18a08c' };
export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /></head><body>{children}</body></html>;
}
