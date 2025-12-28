import Link from "next/link";

export function TopNavigation() {
  return (
    <nav className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto flex justify-between content-center p-6">
        <div className="text-2xl hover:text-gray-200">
          <Link href="/">App 🚀</Link>
        </div>
        <ul className="flex gap-8 text-xl">
          <li className="hover:text-gray-200">
            <Link href="/signup">Sign Up</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
