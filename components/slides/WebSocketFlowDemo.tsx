'use client';

import { useState } from 'react';
import EditableText from '../EditableText';

export default function WebSocketFlowDemo() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      titleKey: 'wsFlowDemo.step1Title',
      descKey: 'wsFlowDemo.step1Desc',
      packetPosition: 'top-[35%]',
      packetLabelKey: 'wsFlowDemo.step1Label',
    },
    {
      titleKey: 'wsFlowDemo.step2Title',
      descKey: 'wsFlowDemo.step2Desc',
      packetPosition: null,
      packetLabel: null,
    },
    {
      titleKey: 'wsFlowDemo.step3Title',
      descKey: 'wsFlowDemo.step3Desc',
      packetPosition: 'top-[45%]',
      packetLabelKey: 'wsFlowDemo.step3Label',
    },
    {
      titleKey: 'wsFlowDemo.step4Title',
      descKey: 'wsFlowDemo.step4Desc',
      packetPosition: 'top-[55%]',
      packetLabelKey: 'wsFlowDemo.step4Label',
    },
    {
      titleKey: 'wsFlowDemo.step5Title',
      descKey: 'wsFlowDemo.step5Desc',
      packetPosition: 'top-[45%]',
      packetLabelKey: 'wsFlowDemo.step5Label',
    },
    {
      titleKey: 'wsFlowDemo.step6Title',
      descKey: 'wsFlowDemo.step6Desc',
      packetPosition: 'top-[55%]',
      packetLabelKey: 'wsFlowDemo.step6Label',
    },
    {
      titleKey: 'wsFlowDemo.step7Title',
      descKey: 'wsFlowDemo.step7Desc',
      packetPosition: null,
      packetLabel: null,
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

  const isConnected = currentStep >= 1;

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="mb-6">
        <EditableText
          contentKey="wsFlow.title"
          as="h3"
          className="text-2xl font-bold text-gray-900 mb-2"
        />
        <EditableText
          contentKey="wsFlow.subtitle"
          as="p"
          className="text-base text-gray-600"
        />
      </div>

      {/* Main visualization */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6 border border-gray-200 relative">
        {isConnected && (
          <div className="absolute top-4 right-4 z-20">
            <div className="flex items-center gap-2 bg-[#00A3A8] text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              Connecté
            </div>
          </div>
        )}

        <div className="relative h-[450px] flex flex-col justify-between">
          {/* Client */}
          <div className="relative z-10">
            <div className="flex flex-col items-center">
              <div className={`w-28 h-28 rounded-lg flex items-center justify-center shadow-md transition-all duration-500 ${
                [2, 4].includes(currentStep)
                  ? 'bg-[#9B2B4C] scale-105'
                  : 'bg-[#B55167]'
              }`}>
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="mt-2 text-base font-semibold text-gray-800">Client</p>
            </div>
          </div>

          {/* Connection line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gray-300 rounded-full">
            {isConnected && (
              <div className="absolute inset-0 bg-[#00A3A8] rounded-full opacity-70"></div>
            )}
          </div>

          {/* Animated packet */}
          {steps[currentStep].packetPosition && steps[currentStep].packetLabelKey && (
            <div className={`absolute left-1/2 -translate-x-1/2 ${steps[currentStep].packetPosition} transition-all duration-700 ease-in-out z-20`}>
              <div className={`px-5 py-3 rounded-lg shadow-lg bg-[#00A3A8] text-white font-semibold text-sm whitespace-nowrap`}>
                <EditableText
                  contentKey={steps[currentStep].packetLabelKey}
                  as="span"
                  className="text-white font-semibold text-sm"
                />
              </div>
            </div>
          )}

          {/* Server */}
          <div className="relative z-10">
            <div className="flex flex-col items-center">
              <div className={`w-28 h-28 rounded-lg flex items-center justify-center shadow-md transition-all duration-500 ${
                [3, 5].includes(currentStep)
                  ? 'bg-[#00A3A8] scale-105'
                  : 'bg-[#33B5B9]'
              }`}>
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <p className="mt-2 text-base font-semibold text-gray-800">Serveur</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current step info */}
      <div className="bg-gray-50 rounded-lg p-5 mb-6 border-l-4 border-[#00A3A8]">
        <EditableText
          contentKey={steps[currentStep].titleKey}
          as="h4"
          className="text-lg font-bold text-gray-900 mb-1"
        />
        <EditableText
          contentKey={steps[currentStep].descKey}
          as="p"
          className="text-gray-700 text-sm"
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <button
          onClick={reset}
          className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-5 rounded-lg shadow transition"
        >
          Reset
        </button>
        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className="bg-[#9B2B4C] hover:bg-[#7A2239] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-2 px-5 rounded-lg shadow transition"
        >
          ← Précédent
        </button>
        <div className="bg-white px-5 py-2 rounded-lg shadow border border-gray-200 font-semibold text-gray-800 text-sm">
          {currentStep + 1} / {steps.length}
        </div>
        <button
          onClick={nextStep}
          disabled={currentStep === steps.length - 1}
          className="bg-[#00A3A8] hover:bg-[#008A8E] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-2 px-5 rounded-lg shadow transition"
        >
          Suivant →
        </button>
      </div>

      {/* Advantages summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-teal-50 border-l-4 border-[#00A3A8] p-4 rounded-lg">
          <EditableText
            contentKey="wsFlowDemo.advantage1Title"
            as="p"
            className="font-semibold text-gray-900 text-sm"
          />
          <EditableText
            contentKey="wsFlowDemo.advantage1Desc"
            as="p"
            className="text-xs text-gray-600 mt-1"
          />
        </div>
        <div className="bg-teal-50 border-l-4 border-[#00A3A8] p-4 rounded-lg">
          <EditableText
            contentKey="wsFlowDemo.advantage2Title"
            as="p"
            className="font-semibold text-gray-900 text-sm"
          />
          <EditableText
            contentKey="wsFlowDemo.advantage2Desc"
            as="p"
            className="text-xs text-gray-600 mt-1"
          />
        </div>
        <div className="bg-teal-50 border-l-4 border-[#00A3A8] p-4 rounded-lg">
          <EditableText
            contentKey="wsFlowDemo.advantage3Title"
            as="p"
            className="font-semibold text-gray-900 text-sm"
          />
          <EditableText
            contentKey="wsFlowDemo.advantage3Desc"
            as="p"
            className="text-xs text-gray-600 mt-1"
          />
        </div>
      </div>
    </div>
  );
}
