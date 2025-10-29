import EditableText from '../EditableText';
import Image from 'next/image';

export default function IntroSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 blur-3xl opacity-30 animate-pulse"></div>
        <h1 className="text-7xl font-black mb-4 relative">
          <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            <EditableText
              contentKey="intro.title"
              as="span"
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent"
            />
          </span>
        </h1>
      </div>

      <EditableText
        contentKey="intro.subtitle"
        as="p"
        className="text-3xl text-gray-700 mb-8 font-light"
      />

      <div className="flex gap-4 items-center mt-8">
        <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-transparent rounded-full"></div>
        <div className="animate-bounce">
          <Image
            src="/gazelle.png"
            alt="Gazelle"
            width={96}
            height={96}
            className="object-contain"
          />
        </div>
        <div className="w-32 h-1 bg-gradient-to-l from-blue-500 to-transparent rounded-full"></div>
      </div>

      <EditableText
        contentKey="intro.tagline"
        as="p"
        className="text-xl text-gray-500 mt-12 italic"
      />

      <div className="mt-16 pt-8 border-t border-gray-300">
        <p className="text-lg text-gray-600 font-medium">
          Présenté par <span className="font-bold text-gray-800">Achraf ACHKARI-BEGDOURI</span>
        </p>
      </div>
    </div>
  );
}
