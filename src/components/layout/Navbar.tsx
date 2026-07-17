import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-border">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-2xl font-bold">
          SplitSphere
        </Link>

        <div className="flex items-center gap-6">
          <Link href="#">Features</Link>
          <Link href="#">Pricing</Link>
          <Link href="#">Login</Link>
        </div>
      </div>
    </nav>
  );
}
