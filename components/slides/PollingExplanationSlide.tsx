'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function PollingExplanationSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(4);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-5xl mx-auto">
      <EditableText
        contentKey="polling.title"
        as="h2"
        className="text-4xl font-bold text-gray-900 mb-8 text-center"
      />

      {/* What is Polling? */}
      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-200 mb-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🔄</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            Qu'est-ce que le Polling HTTP ?
          </h3>
        </div>

        <div className="space-y-4">
          <p className="text-lg text-gray-700 leading-relaxed">
            Le <strong>polling HTTP</strong> est une technique où le client envoie des requêtes répétées au serveur à intervalles réguliers pour vérifier s'il y a de nouvelles données.
          </p>

          <div className="bg-white rounded-lg p-6 border-l-4 border-blue-500">
            <p className="text-gray-700 mb-4">
              <strong>Comment ça marche :</strong>
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-bold text-blue-700">1</span>
                </div>
                <p className="text-gray-600">Le client envoie une requête au serveur : "Y a-t-il des nouveautés ?"</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-bold text-blue-700">2</span>
                </div>
                <p className="text-gray-600">Le serveur répond avec les données disponibles (ou "non, rien de nouveau")</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-bold text-blue-700">3</span>
                </div>
                <p className="text-gray-600">Le client attend un certain temps (ex: 1 seconde)</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-bold text-blue-700">4</span>
                </div>
                <p className="text-gray-600">Le cycle recommence indéfiniment</p>
              </div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4 border border-green-300">
            <p className="text-green-800">
              <strong>✅ Avantage :</strong> Permet de simuler une communication "temps réel" avec HTTP classique
            </p>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400 mt-4">
            <EditableText
              contentKey="polling.pollingJoke"
              as="p"
              className="text-sm text-yellow-900 italic"
              multiline
            />
          </div>
        </div>
      </RevealablePanel>

      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
      >
        {/* The problem */}
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">❌</span>
            </div>
            <EditableText
              contentKey="polling.problemTitle"
              as="h3"
              className="text-xl font-bold text-gray-900"
            />
          </div>

          <div className="space-y-4 text-gray-700">
            <EditableText
              contentKey="polling.problemDesc1"
              as="p"
              className="leading-relaxed text-gray-700"
              multiline
            />
            <EditableText
              contentKey="polling.problemDesc2"
              as="p"
              className="leading-relaxed text-gray-700"
              multiline
            />
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-gray-400">
            <EditableText
              contentKey="polling.problemQuote"
              as="p"
              className="text-sm text-gray-600 italic"
            />
          </div>
        </div>

        {/* HTTP Polling solution */}
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🔄</span>
            </div>
            <EditableText
              contentKey="polling.solutionTitle"
              as="h3"
              className="text-xl font-bold text-gray-900"
            />
          </div>

          <div className="space-y-4 text-gray-700">
            <EditableText
              contentKey="polling.solutionDesc1"
              as="p"
              className="leading-relaxed text-gray-700"
              multiline
            />
            <EditableText
              contentKey="polling.solutionDesc2"
              as="p"
              className="leading-relaxed text-gray-700"
              multiline
            />
          </div>

          <div className="mt-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <EditableText
                  contentKey="polling.example1"
                  as="span"
                  className="text-gray-600 text-sm"
                />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <EditableText
                  contentKey="polling.example2"
                  as="span"
                  className="text-gray-600 text-sm"
                />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <EditableText
                  contentKey="polling.example3"
                  as="span"
                  className="text-gray-600 text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </RevealablePanel>

      {/* Problems with polling */}
      <RevealablePanel
        isVisible={isPanelVisible(2)}
        className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 mb-8"
      >
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span className="text-red-500">⚠️</span>
          <EditableText
            contentKey="polling.problemsTitle"
            as="span"
            className="text-xl font-bold text-gray-900"
          />
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <EditableText
              contentKey="polling.issue1Title"
              as="h4"
              className="font-semibold text-gray-900 mb-2"
            />
            <EditableText
              contentKey="polling.issue1Desc"
              as="p"
              className="text-sm text-gray-600"
              multiline
            />
          </div>
          <div>
            <EditableText
              contentKey="polling.issue2Title"
              as="h4"
              className="font-semibold text-gray-900 mb-2"
            />
            <EditableText
              contentKey="polling.issue2Desc"
              as="p"
              className="text-sm text-gray-600"
              multiline
            />
          </div>
          <div>
            <EditableText
              contentKey="polling.issue3Title"
              as="h4"
              className="font-semibold text-gray-900 mb-2"
            />
            <EditableText
              contentKey="polling.issue3Desc"
              as="p"
              className="text-sm text-gray-600"
              multiline
            />
          </div>
        </div>
      </RevealablePanel>

      {/* WebSocket solution */}
      <RevealablePanel
        isVisible={isPanelVisible(3)}
        className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-8 shadow-lg border border-teal-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center">
            <span className="text-2xl">✨</span>
          </div>
          <EditableText
            contentKey="polling.wsTitle"
            as="h3"
            className="text-xl font-bold text-gray-900"
          />
        </div>

        <EditableText
          contentKey="polling.wsDesc"
          as="p"
          className="text-gray-700 leading-relaxed mb-4"
          multiline
        />

        <div className="flex items-center gap-4 justify-center p-6 bg-white rounded-lg">
          <div className="text-center">
            <div className="text-3xl mb-2">👤</div>
            <EditableText
              contentKey="polling.wsClientLabel"
              as="p"
              className="text-sm font-medium"
            />
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="text-teal-500 text-2xl">⟷</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🖥️</div>
            <EditableText
              contentKey="polling.wsServerLabel"
              as="p"
              className="text-sm font-medium"
            />
          </div>
        </div>

        <EditableText
          contentKey="polling.wsFooter"
          as="p"
          className="text-sm text-center text-gray-600 mt-4"
        />
      </RevealablePanel>
    </div>
  );
}
