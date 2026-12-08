import "./globals.css";

export const metadata = {
  title: "Srikanth Reddy — AI / ML Engineer",
  description:
    "Portfolio of Srikanth Reddy, building RAG pipelines, LLM-powered apps, medical-imaging deep learning models and full-stack applications.",
  // TODO: Set this to the real domain before deployment.
  metadataBase: new URL("https://srikanthreddy.dev"),
  openGraph: {
    title: "Srikanth Reddy — AI / ML Engineer",
    description:
      "Building RAG pipelines, LLM-powered apps, medical-imaging deep learning models and full-stack applications.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#070a12",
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
