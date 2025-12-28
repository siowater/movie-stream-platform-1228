import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <h1 className="text-lg sm:text-2xl font-bold text-indigo-600">
              動画配信プラットフォーム
            </h1>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              コース一覧
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

