"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-xl">
          IAM Essentials
        </Link>

        <ul className="flex gap-6 text-slate-700">
          <li>
            <Link href="/o-que-e-iam" className="hover:text-blue-600">
              O que é IAM
            </Link>
          </li>
          <li>
            <Link href="/ferramentas" className="hover:text-blue-600">
              Ferramentas
            </Link>
          </li>
          <li>
            <Link href="/empregos" className="hover:text-blue-600">
              Empregos
            </Link>
          </li>
          <li>
            <Link href="/novidades" className="hover:text-blue-600">
              Novidades
            </Link>
          </li>
        </ul>

        <div className="flex gap-2 text-sm">
          <span className="font-semibold cursor-pointer">PT</span>
          <span className="cursor-pointer text-slate-500">EN</span>
        </div>
      </div>
    </nav>
  );
}
