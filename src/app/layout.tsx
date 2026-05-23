// Root layout — next-intl middleware handles locale redirect from /  to /[locale]
// This file is required by Next.js App Router even when all real pages live under [locale]/
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
