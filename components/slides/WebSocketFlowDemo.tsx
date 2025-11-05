'use client';

import { useState } from 'react';
import EditableText from '../EditableText';

export default function WebSocketFlowDemo() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'État Initial',
      desc: 'Le client et le serveur sont déconnectés',
      showRequest: false,
      showResponse: false,
      isConnected: false,
    },
    {
      title: 'Handshake (HTTP Upgrade)',
      desc: 'Le client initie la connexion WebSocket via une requête HTTP Upgrade',
      showRequest: true,
      showResponse: false,
      isConnected: false,
      requestLabel: 'HTTP Upgrade',
    },
    {
      title: 'Connexion Établie',
      desc: 'La connexion persistante est maintenant ouverte - reste ouverte pour la communication bidirectionnelle',
      showRequest: false,
      showResponse: false,
      isConnected: true,
    },
    {
      title: 'Client → Serveur',
      desc: 'Le client envoie un message via la connexion ouverte',
      showRequest: true,
      showResponse: false,
      isConnected: true,
      requestLabel: 'Message 1',
    },
    {
      title: 'Serveur → Client',
      desc: 'Le serveur répond via la même connexion ouverte',
      showRequest: false,
      showResponse: true,
      isConnected: true,
      responseLabel: 'Réponse 1',
      serverProcessing: true,
    },
    {
      title: 'Push Serveur',
      desc: 'Le serveur peut pousser des données à tout moment sans requête du client',
      showRequest: false,
      showResponse: true,
      isConnected: true,
      responseLabel: 'Push Serveur',
      highlight: 'server',
    },
    {
      title: 'Client → Serveur',
      desc: 'Le client envoie un autre message (pas besoin de reconnexion)',
      showRequest: true,
      showResponse: false,
      isConnected: true,
      requestLabel: 'Message 2',
    },
    {
      title: 'Flux Bidirectionnel',
      desc: 'Les deux peuvent envoyer des messages à tout moment via la même connexion persistante',
      showRequest: true,
      showResponse: true,
      isConnected: true,
      requestLabel: 'Message 3',
      responseLabel: 'Réponse 2',
      highlight: 'both',
    },
    {
      title: 'Toujours Connecté',
      desc: 'La connexion reste ouverte - prête pour d\'autres messages dans les deux sens',
      showRequest: false,
      showResponse: false,
      isConnected: true,
    },
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const reset = () => {
    setCurrentStep(0);
  };

  const step = steps[currentStep];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="mb-8">
        <h3 className="text-3xl font-bold text-gray-900 mb-2">Flux WebSocket</h3>
        <p className="text-lg text-gray-600">Connexion bidirectionnelle persistante (un handshake, communication continue)</p>
      </div>

      {/* Main visualization */}
      <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl shadow-xl p-8 mb-8 border-2 border-teal-200 relative">

        {/* Connection status indicator */}
        {step.isConnected && (
          <div className="absolute top-4 right-4 z-20">
            <div className="flex items-center gap-2 bg-[#00A3A8] text-white px-4 py-2 rounded-lg shadow-lg">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="font-bold">Connecté</span>
            </div>
          </div>
        )}

        <div className="relative h-[400px] flex items-center justify-between px-12">

          {/* Client */}
          <div className="relative z-20">
            <div className={`w-32 h-32 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-500 ${
              step.showRequest || step.highlight === 'both'
                ? 'bg-[#9B2B4C] scale-110 ring-4 ring-[#9B2B4C] ring-opacity-50'
                : 'bg-[#B55167]'
            }`}>
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="mt-3 text-lg font-bold text-gray-800 text-center">Client</p>
          </div>

          {/* Connection line */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-2">
            <div className={`w-full h-full rounded-full transition-all duration-500 ${
              step.isConnected
                ? 'bg-gradient-to-r from-[#00A3A8] to-[#00D4DB] opacity-80 shadow-lg'
                : 'bg-gray-300 opacity-30'
            }`}>
              {step.isConnected && (
                <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
              )}
            </div>
          </div>

          {/* Request animation */}
          {step.showRequest && (
            <div className="absolute left-[30%] top-[40%] -translate-y-1/2 z-30">
              <div className="flex items-center gap-2 animate-pulse">
                <div className="bg-[#9B2B4C] text-white px-4 py-2 rounded-lg shadow-lg font-semibold text-sm">
                  {step.requestLabel}
                </div>
                <div className="text-[#9B2B4C] text-4xl font-bold">→</div>
              </div>
            </div>
          )}

          {/* Response animation */}
          {step.showResponse && (
            <div className="absolute right-[30%] top-[60%] -translate-y-1/2 z-30">
              <div className="flex items-center gap-2 animate-pulse">
                <div className="text-[#00A3A8] text-4xl font-bold">←</div>
                <div className="bg-[#00A3A8] text-white px-4 py-2 rounded-lg shadow-lg font-semibold text-sm">
                  {step.responseLabel}
                </div>
              </div>
            </div>
          )}

          {/* Server */}
          <div className="relative z-20">
            <div className={`w-32 h-32 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-500 ${
              step.showResponse || step.highlight === 'server' || step.highlight === 'both' || step.isConnected
                ? 'bg-[#00A3A8] scale-110 ring-4 ring-[#00A3A8] ring-opacity-50'
                : 'bg-[#33B5B9]'
            }`}>
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
              </svg>
            </div>
            <p className="mt-3 text-lg font-bold text-gray-800 text-center">Serveur</p>
            {step.serverProcessing && (
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-30">
                <div className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <span className="font-bold text-sm">Traitement...</span>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Current step info */}
      <div className="bg-white rounded-xl p-6 mb-8 border-l-4 border-[#00A3A8] shadow-md">
        <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
        <p className="text-gray-700">{step.desc}</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <button
          onClick={reset}
          className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition"
        >
          Reset
        </button>
        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className="bg-[#9B2B4C] hover:bg-[#7A2239] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition"
        >
          ← Précédent
        </button>
        <div className="bg-white px-6 py-3 rounded-lg shadow-md border-2 border-gray-300 font-bold text-gray-800">
          Étape {currentStep + 1} / {steps.length}
        </div>
        <button
          onClick={nextStep}
          disabled={currentStep === steps.length - 1}
          className="bg-[#00A3A8] hover:bg-[#008A8E] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition"
        >
          Suivant →
        </button>
      </div>

      {/* Client/Server Notice */}
      <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500 mb-6">
        <EditableText
          contentKey="websocketBasics.clientServerNotice"
          as="p"
          className="text-sm text-blue-900 font-medium"
        />
      </div>

      {/* Workflow steps */}
      <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
        <h4 className="text-lg font-bold text-gray-900 mb-4">🔄 Flux de Communication WebSocket</h4>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
              1
            </div>
            <div>
              <EditableText
                contentKey="wsFlowDemo.step1Title"
                as="p"
                className="font-semibold text-gray-900"
              />
              <EditableText
                contentKey="wsFlowDemo.step1Desc"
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
                contentKey="wsFlowDemo.step2Title"
                as="p"
                className="font-semibold text-gray-900"
              />
              <EditableText
                contentKey="wsFlowDemo.step2Desc"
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
                contentKey="wsFlowDemo.step3Title"
                as="p"
                className="font-semibold text-gray-900"
              />
              <EditableText
                contentKey="wsFlowDemo.step3Desc"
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
                contentKey="wsFlowDemo.step4Title"
                as="p"
                className="font-semibold text-gray-900"
              />
              <EditableText
                contentKey="wsFlowDemo.step4Desc"
                as="p"
                className="text-sm text-gray-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
              5
            </div>
            <div>
              <EditableText
                contentKey="wsFlowDemo.step5Title"
                as="p"
                className="font-semibold text-gray-900"
              />
              <EditableText
                contentKey="wsFlowDemo.step5Desc"
                as="p"
                className="text-sm text-gray-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
              6
            </div>
            <div>
              <EditableText
                contentKey="wsFlowDemo.step6Title"
                as="p"
                className="font-semibold text-gray-900"
              />
              <EditableText
                contentKey="wsFlowDemo.step6Desc"
                as="p"
                className="text-sm text-gray-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-[#00A3A8] text-white rounded-full flex items-center justify-center font-bold text-sm">
              7
            </div>
            <div>
              <EditableText
                contentKey="wsFlowDemo.step7Title"
                as="p"
                className="font-semibold text-gray-900"
              />
              <EditableText
                contentKey="wsFlowDemo.step7Desc"
                as="p"
                className="text-sm text-gray-600"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <h5 className="text-sm font-bold text-teal-900 mb-3">✅ Avantages principaux</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <div className="bg-teal-50 rounded-lg p-3 border-l-2 border-teal-400">
              <EditableText
                contentKey="wsFlowDemo.advantage1Title"
                as="p"
                className="font-semibold text-teal-900"
              />
              <EditableText
                contentKey="wsFlowDemo.advantage1Desc"
                as="p"
                className="text-xs text-teal-700 mt-1"
              />
            </div>
            <div className="bg-teal-50 rounded-lg p-3 border-l-2 border-teal-400">
              <EditableText
                contentKey="wsFlowDemo.advantage2Title"
                as="p"
                className="font-semibold text-teal-900"
              />
              <EditableText
                contentKey="wsFlowDemo.advantage2Desc"
                as="p"
                className="text-xs text-teal-700 mt-1"
              />
            </div>
            <div className="bg-teal-50 rounded-lg p-3 border-l-2 border-teal-400">
              <EditableText
                contentKey="wsFlowDemo.advantage3Title"
                as="p"
                className="font-semibold text-teal-900"
              />
              <EditableText
                contentKey="wsFlowDemo.advantage3Desc"
                as="p"
                className="text-xs text-teal-700 mt-1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
