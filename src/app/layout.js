import "./globals.css";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";

export const metadata = {
  title: "Ali's Motors",
  description: "Car repair services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}