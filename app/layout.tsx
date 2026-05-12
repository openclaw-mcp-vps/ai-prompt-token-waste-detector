import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Token Waste Detector – Find Wasted Tokens in AI Prompts",
  description: "Analyze your AI prompts, detect redundant phrases, and get token-saving rewrites without performance loss. Built for prompt engineers and AI product teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="844d0e4a-25bc-4c18-961a-7e8204a0dbcc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
