import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Quantum Surge | Security+ preparation", description: "A calm, adaptive Security+ learning accelerator." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
