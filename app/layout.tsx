
 export const metadata = {
  title: 'ULTRON AI',
  description: 'Voice Assistant',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-black text-red-500">{children}</body>
    </html>
  );
}
