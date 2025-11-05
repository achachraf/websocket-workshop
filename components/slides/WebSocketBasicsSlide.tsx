'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WebSocketBasicsSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(2);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <EditableText
          contentKey="websocketBasics.title"
          as="h2"
          className="text-4xl font-bold text-gray-900 mb-3 text-center"
        />
        <EditableText
          contentKey="websocketBasics.subtitle"
          as="p"
          className="text-lg text-gray-600 text-center"
        />
      </div>

      {/* Main content */}
      <div className="space-y-6">
        {/* Protocol Overview */}
        <RevealablePanel
          isVisible={isPanelVisible(0)}
          className="bg-white rounded-lg p-6 border border-gray-200 shadow"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-[#00A3A8]">🔌</span>
            <EditableText
              contentKey="websocketBasics.overviewTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
          <EditableText
            contentKey="websocketBasics.overviewDesc1"
            as="p"
            className="text-gray-700 leading-relaxed mb-4"
            multiline
          />
          <EditableText
            contentKey="websocketBasics.overviewDesc2"
            as="p"
            className="text-gray-700 leading-relaxed"
            multiline
          />
        </RevealablePanel>

        {/* Key Characteristics */}
        <RevealablePanel
          isVisible={isPanelVisible(1)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-3 text-lg flex items-center gap-2">
              ✅ <EditableText
                contentKey="websocketBasics.advantagesTitle"
                as="span"
                className="font-bold text-gray-900"
              />
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-[#00A3A8] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.advantage1"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#00A3A8] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.advantage2"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#00A3A8] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.advantage3"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#00A3A8] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.advantage4"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#00A3A8] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.advantage5"
                  as="span"
                  className="text-gray-700"
                />
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-3 text-lg flex items-center gap-2">
              ⚠️ <EditableText
                contentKey="websocketBasics.considerationsTitle"
                as="span"
                className="font-bold text-gray-900"
              />
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-[#9B2B4C] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.consideration1"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#9B2B4C] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.consideration2"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#9B2B4C] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.consideration3"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#9B2B4C] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.consideration4"
                  as="span"
                  className="text-gray-700"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-[#9B2B4C] flex-shrink-0">→</span>
                <EditableText
                  contentKey="websocketBasics.consideration5"
                  as="span"
                  className="text-gray-700"
                />
              </li>
            </ul>
          </div>
        </RevealablePanel>

      </div>
    </div>
  );
}
