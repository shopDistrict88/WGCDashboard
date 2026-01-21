import './globals.css';
import Navbar from './components/navbar';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: 'black',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
