
export const metadata = {
  title: "Recipe Extractor",
  description: "Extract recipe text from TikTok or Instagram URLs"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: "sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
