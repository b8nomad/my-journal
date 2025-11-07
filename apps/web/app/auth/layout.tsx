import Image from "next/image";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="mx-auto flex items-center gap-3 py-8">
        <Image src="/logo.png" alt="My Journal logo" width={60} height={60} priority />
        <h1 className="text-2xl font-semibold tracking-tight">My Journal</h1>
      </header>
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="w-full max-w-md">{children}</div>
      </div>
      <footer className="mx-auto mt-8 py-4 text-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} My Journal. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
