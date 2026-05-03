import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RunbookAI – Generate Incident Runbooks from Slack",
  description: "Analyze past incident response conversations and generate standardized runbooks and playbooks automatically using AI."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ad88a2ed-f24d-4448-95dd-c46afb8e39e2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
