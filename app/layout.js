import './globals.css';
import { Orbitron } from "next/font/google";
import { AuthProvider } from './contexts/AuthContext';

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-orbitron",
});

export const metadata = {
  title: 'Braniacs Security',
  description: 'Cybersecurity. Account Recovery. Digital Protection.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
