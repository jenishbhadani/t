import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TeamOrbit — Project Management, Simplified",
    template: "%s | TeamOrbit",
  },
  description:
    "Plan sprints, track tasks, and keep every project moving — all in one workspace. Everything your team needs to ship.",
  keywords: ["project management", "task tracking", "team collaboration", "kanban", "sprints"],
  openGraph: {
    title: "TeamOrbit — Project Management, Simplified",
    description: "Everything your team needs to ship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
