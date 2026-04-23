import "./globals.css";
import Navigation from '../app/components/Navigation/Navigation'

export const metadata = {
  title: "Spa-Service",
  description: "le meilleure lieux pour des massages",
  icons: {
    icon: "/logoSpa.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <main>
          {children}
        </main>
         <Navigation/>
      </body>
    </html>
  );
}
