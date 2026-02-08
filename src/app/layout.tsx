import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'EARTH → OUTER WORLDS',
    description: 'Real planets. Real distances. Real time. A scientific journey from Earth to the edge of our Solar System.',
    themeColor: '#000000',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;500;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="font-sans antialiased">
                {children}
            </body>
        </html>
    );
}
