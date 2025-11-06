'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WebSocketAuthSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(4);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-3 text-center">
        <EditableText
          contentKey="wsAuth.title"
          as="span"
          className="text-4xl font-bold text-gray-900"
        />
      </h2>
      <p className="text-lg text-gray-600 text-center mb-8">
        <EditableText
          contentKey="wsAuth.subtitle"
          as="span"
          className="text-lg text-gray-600"
        />
      </p>

      {/* Problem: No native auth */}
      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-red-50 rounded-xl p-8 shadow-lg border-2 border-red-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">⚠️</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            <EditableText
              contentKey="wsAuth.problemTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
        </div>

        <div className="space-y-4">
          <EditableText
            contentKey="wsAuth.problemDesc"
            as="p"
            className="text-gray-700 leading-relaxed"
            multiline
          />

          <div className="bg-white rounded-lg p-5 border-l-4 border-red-500">
            <p className="text-gray-700 mb-3">
              <strong>❌ Ce qui ne fonctionne PAS :</strong>
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex gap-2">
                <span className="text-red-500 flex-shrink-0">→</span>
                <EditableText
                  contentKey="wsAuth.problem1"
                  as="span"
                  className="text-gray-600"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-red-500 flex-shrink-0">→</span>
                <EditableText
                  contentKey="wsAuth.problem2"
                  as="span"
                  className="text-gray-600"
                />
              </li>
              <li className="flex gap-2">
                <span className="text-red-500 flex-shrink-0">→</span>
                <EditableText
                  contentKey="wsAuth.problem3"
                  as="span"
                  className="text-gray-600"
                />
              </li>
            </ul>
          </div>
        </div>
      </RevealablePanel>

      {/* Solution: Cookie-based auth */}
      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-8 shadow-lg border-2 border-green-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">✅</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            <EditableText
              contentKey="wsAuth.solutionTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
        </div>

        <div className="space-y-4">
          <EditableText
            contentKey="wsAuth.solutionIntro"
            as="p"
            className="text-gray-700 leading-relaxed mb-4"
            multiline
          />

          <div className="bg-white rounded-lg p-6">
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-green-600">🔄</span>
              Flux d'authentification
            </h4>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div>
                  <EditableText
                    contentKey="wsAuth.step1Title"
                    as="p"
                    className="font-semibold text-gray-900"
                  />
                  <EditableText
                    contentKey="wsAuth.step1Desc"
                    as="p"
                    className="text-sm text-gray-600 mt-1"
                    multiline
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div>
                  <EditableText
                    contentKey="wsAuth.step2Title"
                    as="p"
                    className="font-semibold text-gray-900"
                  />
                  <EditableText
                    contentKey="wsAuth.step2Desc"
                    as="p"
                    className="text-sm text-gray-600 mt-1"
                    multiline
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div>
                  <EditableText
                    contentKey="wsAuth.step3Title"
                    as="p"
                    className="font-semibold text-gray-900"
                  />
                  <EditableText
                    contentKey="wsAuth.step3Desc"
                    as="p"
                    className="text-sm text-gray-600 mt-1"
                    multiline
                  />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  4
                </div>
                <div>
                  <EditableText
                    contentKey="wsAuth.step4Title"
                    as="p"
                    className="font-semibold text-gray-900"
                  />
                  <EditableText
                    contentKey="wsAuth.step4Desc"
                    as="p"
                    className="text-sm text-gray-600 mt-1"
                    multiline
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealablePanel>

      {/* Session Management */}
      <RevealablePanel
        isVisible={isPanelVisible(2)}
        className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🔐</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            <EditableText
              contentKey="wsAuth.sessionTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-5 border-l-4 border-blue-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-blue-600">🔄</span>
              <EditableText
                contentKey="wsAuth.refreshTitle"
                as="span"
                className="font-bold text-gray-900"
              />
            </h4>
            <EditableText
              contentKey="wsAuth.refreshDesc"
              as="p"
              className="text-sm text-gray-700"
              multiline
            />
          </div>

          <div className="bg-orange-50 rounded-lg p-5 border-l-4 border-orange-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-orange-600">⏱️</span>
              <EditableText
                contentKey="wsAuth.expiryTitle"
                as="span"
                className="font-bold text-gray-900"
              />
            </h4>
            <EditableText
              contentKey="wsAuth.expiryDesc"
              as="p"
              className="text-sm text-gray-700"
              multiline
            />
          </div>
        </div>
      </RevealablePanel>

      {/* Best Practices */}
      <RevealablePanel
        isVisible={isPanelVisible(3)}
        className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-purple-200"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">💡</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            <EditableText
              contentKey="wsAuth.bestPracticesTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
            <EditableText
              contentKey="wsAuth.practice1"
              as="p"
              className="text-sm text-gray-700"
              multiline
            />
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
            <EditableText
              contentKey="wsAuth.practice2"
              as="p"
              className="text-sm text-gray-700"
              multiline
            />
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
            <EditableText
              contentKey="wsAuth.practice3"
              as="p"
              className="text-sm text-gray-700"
              multiline
            />
          </div>
          <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
            <EditableText
              contentKey="wsAuth.practice4"
              as="p"
              className="text-sm text-gray-700"
              multiline
            />
          </div>
        </div>

        <div className="mt-6 bg-purple-100 rounded-lg p-4 border border-purple-300">
          <p className="text-purple-900 text-sm">
            <strong>💡 Point clé :</strong> <EditableText
              contentKey="wsAuth.keyPoint"
              as="span"
              className="text-purple-900 text-sm"
              multiline
            />
          </p>
        </div>
      </RevealablePanel>
    </div>
  );
}
