import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "CV Ibrahima fall",
};
export default function CVLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <h1>Layout CV</h1>
    </>
  );
}
