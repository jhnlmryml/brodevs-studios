import {Bebas_Neue, Inter, Montserrat} from "next/font/google";
import "./globals.css";
import {Toaster} from "sonner";

const bebas = Bebas_Neue({
   variable: "--font-bebas",
   subsets: ["latin"],
   weight: "400",
   display: "swap",
});

const inter = Inter({
   variable: "--font-inter",
   subsets: ["latin"],
   display: "swap",
});

const montserrat = Montserrat({
   variable: "--font-montserrat",
   subsets: ["latin"],
   weight: ["600"],
   display: "swap",
});

export const metadata = {
   title: "BRODEVS STUDIOS | Web Design, Development & Creative Digital",
   description: "BRODEVS STUDIOS designs and builds distinctive websites and digital experiences. Explore our web design, development, and creative digital services.",
   applicationName: "BRODEVS STUDIOS",
   icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/favicon.svg" },
};

export default function RootLayout({children}) {
   return (
      <html
         lang="en"
         className={`${bebas.variable} ${inter.variable} ${montserrat.variable}`}
      >
      <body className="antialiased font-body">
      {/*<Navbar/>*/}
      <main>{children}</main>
      <Toaster richColors position="top-right" />
      </body>
      </html>
   );
}
