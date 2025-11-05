import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SGN Fast Track & Meet-and-Greet Guide',
  description: 'Reputable providers, reviews context, and typical pricing for fast-track immigration services at Tan Son Nhat (SGN), Ho Chi Minh City.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header>
            <h1>SGN Fast Track & Meet-and-Greet Guide</h1>
            <p className="tagline">Get through immigration faster at Tan Son Nhat (SGN)</p>
          </header>
          <main>{children}</main>
          <footer>
            <p>
              Independent, informational guide. Verify latest pricing on provider sites.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
