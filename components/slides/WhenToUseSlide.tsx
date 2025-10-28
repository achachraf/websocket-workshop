'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WhenToUseSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(3);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-5xl mx-auto">
      <EditableText
        contentKey="whenToUse.title"
        as="h2"
        className="text-5xl font-black text-gray-900 mb-12 text-center"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Use HTTP */}
        <RevealablePanel isVisible={isPanelVisible(0)} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-3xl">
              🌐
            </div>
            <EditableText
              contentKey="whenToUse.httpTitle"
              as="h3"
              className="text-2xl font-bold text-gray-900"
            />
          </div>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.httpReason1"
                as="p"
                className="text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.httpReason2"
                as="p"
                className="text-gray-700"
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.httpReason3"
                as="p"
                className="text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.httpReason4"
                as="p"
                className="text-gray-700"
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.httpReason5"
                as="p"
                className="text-gray-700"
              />
            </li>
          </ul>

          <div className="mt-6 pt-6 border-t border-blue-200">
            <EditableText
              contentKey="whenToUse.httpExamplesLabel"
              as="p"
              className="text-sm font-semibold text-blue-900 mb-2"
            />
            <div className="flex flex-wrap gap-2">
              {['whenToUse.httpEx1', 'whenToUse.httpEx2', 'whenToUse.httpEx3', 'whenToUse.httpEx4'].map((key) => (
                <span key={key} className="bg-blue-200 text-blue-900 text-xs font-medium px-3 py-1 rounded-full">
                  <EditableText
                    contentKey={key}
                    as="span"
                    className="text-blue-900 text-xs"
                  />
                </span>
              ))}
            </div>
          </div>
        </RevealablePanel>

        {/* Use WebSocket */}
        <RevealablePanel isVisible={isPanelVisible(1)} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center text-3xl">
              ⚡
            </div>
            <EditableText
              contentKey="whenToUse.wsTitle"
              as="h3"
              className="text-2xl font-bold text-gray-900"
            />
          </div>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.wsReason1"
                as="p"
                className="text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.wsReason2"
                as="p"
                className="text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.wsReason3"
                as="p"
                className="text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.wsReason4"
                as="p"
                className="text-gray-700"
              />
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl flex-shrink-0">✓</span>
              <EditableText
                contentKey="whenToUse.wsReason5"
                as="p"
                className="text-gray-700"
              />
            </li>
          </ul>

          <div className="mt-6 pt-6 border-t border-green-200">
            <EditableText
              contentKey="whenToUse.wsExamplesLabel"
              as="p"
              className="text-sm font-semibold text-green-900 mb-2"
            />
            <div className="flex flex-wrap gap-2">
              {['whenToUse.wsEx1', 'whenToUse.wsEx2', 'whenToUse.wsEx3', 'whenToUse.wsEx4'].map((key) => (
                <span key={key} className="bg-green-200 text-green-900 text-xs font-medium px-3 py-1 rounded-full">
                  <EditableText
                    contentKey={key}
                    as="span"
                    className="text-green-900 text-xs"
                  />
                </span>
              ))}
            </div>
          </div>
        </RevealablePanel>
      </div>

      <RevealablePanel isVisible={isPanelVisible(2)} className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="text-4xl flex-shrink-0">💡</div>
          <div>
            <EditableText
              contentKey="whenToUse.bothTitle"
              as="h3"
              className="text-xl font-bold text-gray-900 mb-3"
            />
            <EditableText
              contentKey="whenToUse.bothIntro"
              as="p"
              className="text-gray-700 mb-3"
            />
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-500">→</span>
                <EditableText
                  contentKey="whenToUse.bothPoint1"
                  as="span"
                  className="text-gray-700"
                  multiline
                />
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-500">→</span>
                <EditableText
                  contentKey="whenToUse.bothPoint2"
                  as="span"
                  className="text-gray-700"
                  multiline
                />
              </li>
            </ul>
          </div>
        </div>
      </RevealablePanel>
    </div>
  );
}
