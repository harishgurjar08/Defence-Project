import './globals.css';
import AppShell from '../components/AppShell';

export const metadata = {
  title: 'PROJECT G — defence Intelligence System',
  description:
    'AI-powered defence Intelligence System featuring deepfake detection, fake news analysis, and tactical response planning. Powered by Google Gemini.',
  keywords: 'defence intelligence, AI, deepfake detection, fake news, tactical planning',
  authors: [{ name: 'Harish Singh' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🛡️</text></svg>"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
