import ClickBlur from '@/components/ClickBlur';
import HoverSounds from '@/components/HoverSounds';
import './styles.css';
import './project.css';

export const metadata = {
  title: 'Aaheli — My Portfolio',
  description: 'Portfolio of Aaheli, a communication design student in Delhi building user-centred digital products, brand identities, films and a visual novel game.',
  // every link in the tags below is made absolute from this address
  metadataBase: new URL('https://aaheli-portfolio.vercel.app'),
  openGraph: {
    type: 'website',
    url: 'https://aaheli-portfolio.vercel.app/',
    siteName: 'Aaheli — Portfolio',
    title: 'Aaheli — My Portfolio',
    description: 'Portfolio of Aaheli, a communication design student in Delhi building user-centred digital products, brand identities, films and a visual novel game.',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aaheli — My Portfolio',
    description: 'Portfolio of Aaheli, a communication design student in Delhi building user-centred digital products, brand identities, films and a visual novel game.',
  },
};

const FONTS = [
  'https://fonts.googleapis.com/css2?family=Azeret+Mono:wght@400;500&family=Big+Shoulders+Display:wght@700&family=Inter:wght@400;500;600;700;800&family=Averia+Libre:wght@700&family=Fredoka:wght@500&display=swap',
  'https://api.fontshare.com/v2/css?f[]=switzer@400,500&display=swap',
  'https://use.typekit.net/aat0nsk.css', // Fuuld, from the Adobe Fonts web project 'Portfolio website'
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      {/* extensions such as Grammarly add attributes to <body> before React loads; don't report that as an error */}
      <body suppressHydrationWarning>
        {FONTS.map((href) => <link key={href} rel="stylesheet" href={href} precedence="default" />)}
        {children}
        <HoverSounds />
        <ClickBlur />
      </body>
    </html>
  );
}
