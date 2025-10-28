'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WebSocketBasicsSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(4);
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
            </ul>
          </div>
        </RevealablePanel>

        {/* How it works */}
        <RevealablePanel
          isVisible={isPanelVisible(2)}
          className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-6 border border-gray-200"
        >
          <h4 className="font-bold text-gray-900 mb-4 text-lg">
            🔄 <EditableText
              contentKey="websocketBasics.flowTitle"
              as="span"
              className="font-bold text-gray-900"
            />
          </h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div>
                <EditableText
                  contentKey="websocketBasics.step1Title"
                  as="p"
                  className="font-semibold text-gray-900"
                />
                <EditableText
                  contentKey="websocketBasics.step1Desc"
                  as="p"
                  className="text-sm text-gray-600"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <EditableText
                  contentKey="websocketBasics.step2Title"
                  as="p"
                  className="font-semibold text-gray-900"
                />
                <EditableText
                  contentKey="websocketBasics.step2Desc"
                  as="p"
                  className="text-sm text-gray-600"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <EditableText
                  contentKey="websocketBasics.step3Title"
                  as="p"
                  className="font-semibold text-gray-900"
                />
                <EditableText
                  contentKey="websocketBasics.step3Desc"
                  as="p"
                  className="text-sm text-gray-600"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
                4
              </div>
              <div>
                <EditableText
                  contentKey="websocketBasics.step4Title"
                  as="p"
                  className="font-semibold text-gray-900"
                />
                <EditableText
                  contentKey="websocketBasics.step4Desc"
                  as="p"
                  className="text-sm text-gray-600"
                />
              </div>
            </div>
          </div>
        </RevealablePanel>

        {/* Real-world use cases */}
        <RevealablePanel
          isVisible={isPanelVisible(3)}
          className="bg-white rounded-lg p-6 border border-gray-200 shadow"
        >
          <h4 className="font-bold text-gray-900 mb-4 text-lg">
            ✨ <EditableText
              contentKey="websocketBasics.useCasesTitle"
              as="span"
              className="font-bold text-gray-900"
            />
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3">
              <p className="text-2xl mb-2">💬</p>
              <EditableText
                contentKey="websocketBasics.useCase1Title"
                as="p"
                className="font-semibold text-gray-900 text-sm"
              />
              <EditableText
                contentKey="websocketBasics.useCase1Desc"
                as="p"
                className="text-xs text-gray-600 mt-1"
              />
            </div>
            <div className="text-center p-3">
              <p className="text-2xl mb-2">📈</p>
              <EditableText
                contentKey="websocketBasics.useCase2Title"
                as="p"
                className="font-semibold text-gray-900 text-sm"
              />
              <EditableText
                contentKey="websocketBasics.useCase2Desc"
                as="p"
                className="text-xs text-gray-600 mt-1"
              />
            </div>
            <div className="text-center p-3">
              <p className="text-2xl mb-2">🎮</p>
              <EditableText
                contentKey="websocketBasics.useCase3Title"
                as="p"
                className="font-semibold text-gray-900 text-sm"
              />
              <EditableText
                contentKey="websocketBasics.useCase3Desc"
                as="p"
                className="text-xs text-gray-600 mt-1"
              />
            </div>
            <div className="text-center p-3">
              <p className="text-2xl mb-2">🔔</p>
              <EditableText
                contentKey="websocketBasics.useCase4Title"
                as="p"
                className="font-semibold text-gray-900 text-sm"
              />
              <EditableText
                contentKey="websocketBasics.useCase4Desc"
                as="p"
                className="text-xs text-gray-600 mt-1"
              />
            </div>
            <div className="text-center p-3">
              <p className="text-2xl mb-2">🤝</p>
              <EditableText
                contentKey="websocketBasics.useCase5Title"
                as="p"
                className="font-semibold text-gray-900 text-sm"
              />
              <EditableText
                contentKey="websocketBasics.useCase5Desc"
                as="p"
                className="text-xs text-gray-600 mt-1"
              />
            </div>
            <div className="text-center p-3">
              <p className="text-2xl mb-2">📡</p>
              <EditableText
                contentKey="websocketBasics.useCase6Title"
                as="p"
                className="font-semibold text-gray-900 text-sm"
              />
              <EditableText
                contentKey="websocketBasics.useCase6Desc"
                as="p"
                className="text-xs text-gray-600 mt-1"
              />
            </div>
          </div>
        </RevealablePanel>
      </div>
    </div>
  );
}
