import { ReactNode } from 'react';

// Pass-through root layout. Each route group renders its own <html>:
// - (frontend)/layout.tsx for the website
// - (payload)/layout.tsx for the Payload admin panel and API routes
export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return children;
}
