import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 py-6 px-8">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image
            src="/Logo_Kereval_WR.png"
            alt="Kereval Logo"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
        </div>
        <p className="text-sm text-gray-600">
          © Kereval {currentYear}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
