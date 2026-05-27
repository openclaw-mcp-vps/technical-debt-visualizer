import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Technical Debt Visualizer – Map & Prioritize Refactoring",
  description: "Scan codebases to identify technical debt hotspots and generate interactive heatmaps with refactoring priority scores."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9d8d227c-7a27-480f-ad90-0d6d8ae599e8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
