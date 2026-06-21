import "./globals.css";
import SmoothScrolller from "@/component/SmoothScrolller";
import Navbar from "@/component/Navbar";

export const metadata = {
  title: "MY_Creative_Portfolio",
  description: "My Portfolio Project",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className= {`h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        <SmoothScrolller>
          {children}
        </SmoothScrolller>
      </body>
    </html>
  );
}
