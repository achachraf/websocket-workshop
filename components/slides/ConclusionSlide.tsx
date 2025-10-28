'use client';

import EditableText from '../EditableText';

export default function ConclusionSlide() {
  return (
    <div className="flex flex-col items-center justify-center h-full max-w-5xl mx-auto">
      <EditableText
        contentKey="conclusion.title"
        as="h2"
        className="text-6xl font-black text-gray-900 mb-8 text-center"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full">
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition">
          <div className="text-5xl mb-4">🎯</div>
          <EditableText
            contentKey="conclusion.keyPoint1Title"
            as="h3"
            className="text-2xl font-bold mb-3 text-white"
          />
          <EditableText
            contentKey="conclusion.keyPoint1Desc"
            as="p"
            className="text-purple-100"
            multiline
          />
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition">
          <div className="text-5xl mb-4">⚡</div>
          <EditableText
            contentKey="conclusion.keyPoint2Title"
            as="h3"
            className="text-2xl font-bold mb-3 text-white"
          />
          <EditableText
            contentKey="conclusion.keyPoint2Desc"
            as="p"
            className="text-blue-100"
            multiline
          />
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition">
          <div className="text-5xl mb-4">🚀</div>
          <EditableText
            contentKey="conclusion.keyPoint3Title"
            as="h3"
            className="text-2xl font-bold mb-3 text-white"
          />
          <EditableText
            contentKey="conclusion.keyPoint3Desc"
            as="p"
            className="text-green-100"
            multiline
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-10 w-full shadow-2xl mb-8">
        <EditableText
          contentKey="conclusion.keyPointsTitle"
          as="h3"
          className="text-3xl font-bold text-white mb-6 text-center"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white">
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">1️⃣</span>
            <EditableText
              contentKey="conclusion.keyPoint1"
              as="p"
              className="text-lg text-white"
              multiline
            />
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">2️⃣</span>
            <EditableText
              contentKey="conclusion.keyPoint2"
              as="p"
              className="text-lg text-white"
              multiline
            />
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">3️⃣</span>
            <EditableText
              contentKey="conclusion.keyPoint3"
              as="p"
              className="text-lg text-white"
              multiline
            />
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">4️⃣</span>
            <EditableText
              contentKey="conclusion.keyPoint4"
              as="p"
              className="text-lg text-white"
              multiline
            />
          </div>
        </div>
      </div>

      <div className="text-center">
        <EditableText
          contentKey="conclusion.thanks"
          as="p"
          className="text-3xl font-bold text-gray-800 mb-4"
        />
        <EditableText
          contentKey="conclusion.question"
          as="p"
          className="text-xl text-gray-600"
        />
      </div>
    </div>
  );
}
