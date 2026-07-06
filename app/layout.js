import "./globals.css";

export const metadata = {
  title: "Sujith Reddy P — AI / ML Engineer",
  description:
    "Cinematic portfolio of Sujith Reddy P — Machine Learning Engineer & Full-Stack Developer building intelligent, secure, cloud-native systems.",
  metadataBase: new URL("https://sujithreddy.dev"),
  openGraph: {
    title: "Sujith Reddy P — AI / ML Engineer",
    description:
      "Machine Learning Engineer & Full-Stack Developer building intelligent, secure, cloud-native systems.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0a0705",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
