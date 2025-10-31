'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function UseCasesSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(2);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  const useCases = [
    {
      icon: '💬',
      titleKey: 'useCases.case1Title',
      descKey: 'useCases.case1Desc',
      exampleKeys: ['useCases.case1Ex1', 'useCases.case1Ex2', 'useCases.case1Ex3'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '📊',
      titleKey: 'useCases.case2Title',
      descKey: 'useCases.case2Desc',
      exampleKeys: ['useCases.case2Ex1', 'useCases.case2Ex2'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '🎮',
      titleKey: 'useCases.case3Title',
      descKey: 'useCases.case3Desc',
      exampleKeys: ['useCases.case3Ex1', 'useCases.case3Ex2', 'useCases.case3Ex3'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: '🔔',
      titleKey: 'useCases.case4Title',
      descKey: 'useCases.case4Desc',
      exampleKeys: ['useCases.case4Ex1', 'useCases.case4Ex2', 'useCases.case4Ex3'],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: '🤝',
      titleKey: 'useCases.case5Title',
      descKey: 'useCases.case5Desc',
      exampleKeys: ['useCases.case5Ex1', 'useCases.case5Ex2', 'useCases.case5Ex3'],
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: '📹',
      titleKey: 'useCases.case6Title',
      descKey: 'useCases.case6Desc',
      exampleKeys: ['useCases.case6Ex1', 'useCases.case6Ex2', 'useCases.case6Ex3'],
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-black text-gray-900 mb-4 text-center">
        <EditableText
          contentKey="useCases.title"
          as="span"
          className="text-gray-900"
        /> <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">WebSocket</span>
      </h2>
      <EditableText
        contentKey="useCases.subtitle"
        as="p"
        className="text-xl text-gray-600 text-center mb-12"
      />

      <RevealablePanel isVisible={isPanelVisible(0)} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {useCases.map((useCase, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
          >
            <div className={`w-20 h-20 bg-gradient-to-br ${useCase.color} rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-lg`}>
              {useCase.icon}
            </div>
            <EditableText
              contentKey={useCase.titleKey}
              as="h3"
              className="text-xl font-bold text-gray-900 mb-2"
            />
            <EditableText
              contentKey={useCase.descKey}
              as="p"
              className="text-gray-600 mb-4"
            />
            <div className="flex flex-wrap gap-2">
              {useCase.exampleKeys.map((exampleKey, i) => (
                <span
                  key={i}
                  className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full"
                >
                  <EditableText
                    contentKey={exampleKey}
                    as="span"
                    className="text-gray-700 text-xs"
                  />
                </span>
              ))}
            </div>
          </div>
        ))}
      </RevealablePanel>

      <RevealablePanel isVisible={isPanelVisible(1)} className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 shadow-lg">
        <EditableText
          contentKey="useCases.commonTitle"
          as="h3"
          className="text-2xl font-bold text-gray-900 mb-4 text-center"
        />
        <EditableText
          contentKey="useCases.commonDesc"
          as="p"
          className="text-lg text-gray-700 text-center max-w-3xl mx-auto"
          multiline
        />
      </RevealablePanel>
    </div>
  );
}
