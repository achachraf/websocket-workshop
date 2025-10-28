'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function ComparisonTableSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(2);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  const comparisons = [
    {
      aspectKey: 'comparison.row1Aspect',
      httpKey: 'comparison.row1Http',
      websocketKey: 'comparison.row1WebSocket',
      winner: 'websocket',
    },
    {
      aspectKey: 'comparison.row2Aspect',
      httpKey: 'comparison.row2Http',
      websocketKey: 'comparison.row2WebSocket',
      winner: 'websocket',
    },
    {
      aspectKey: 'comparison.row3Aspect',
      httpKey: 'comparison.row3Http',
      websocketKey: 'comparison.row3WebSocket',
      winner: 'websocket',
    },
    {
      aspectKey: 'comparison.row4Aspect',
      httpKey: 'comparison.row4Http',
      websocketKey: 'comparison.row4WebSocket',
      winner: 'websocket',
    },
    {
      aspectKey: 'comparison.row5Aspect',
      httpKey: 'comparison.row5Http',
      websocketKey: 'comparison.row5WebSocket',
      winner: 'websocket',
    },
    {
      aspectKey: 'comparison.row6Aspect',
      httpKey: 'comparison.row6Http',
      websocketKey: 'comparison.row6WebSocket',
      winner: 'http',
    },
    {
      aspectKey: 'comparison.row7Aspect',
      httpKey: 'comparison.row7Http',
      websocketKey: 'comparison.row7WebSocket',
      winner: 'http',
    },
    {
      aspectKey: 'comparison.row8Aspect',
      httpKey: 'comparison.row8Http',
      websocketKey: 'comparison.row8WebSocket',
      winner: 'http',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <EditableText
        contentKey="comparison.title"
        as="h2"
        className="text-5xl font-black text-gray-900 mb-4 text-center"
      />
      <EditableText
        contentKey="comparison.subtitle"
        as="p"
        className="text-xl text-gray-600 text-center mb-12"
      />

      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-900 to-gray-800">
              <th className="py-4 px-6 text-left text-white font-bold text-lg">
                <EditableText
                  contentKey="comparison.headerCriteria"
                  as="span"
                  className="text-white font-bold text-lg"
                />
              </th>
              <th className="py-4 px-6 text-left text-white font-bold text-lg">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🌐</span>
                  <EditableText
                    contentKey="comparison.headerHttp"
                    as="span"
                    className="text-white font-bold text-lg"
                  />
                </div>
              </th>
              <th className="py-4 px-6 text-left text-white font-bold text-lg">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <EditableText
                    contentKey="comparison.headerWebSocket"
                    as="span"
                    className="text-white font-bold text-lg"
                  />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((comparison, index) => (
              <tr
                key={index}
                className={`border-b border-gray-200 ${
                  index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                } hover:bg-gray-100 transition`}
              >
                <td className="py-4 px-6 font-semibold text-gray-900">
                  <EditableText
                    contentKey={comparison.aspectKey}
                    as="span"
                    className="font-semibold text-gray-900"
                  />
                </td>
                <td className={`py-4 px-6 ${
                  comparison.winner === 'http'
                    ? 'bg-blue-50 border-l-4 border-blue-500'
                    : ''
                }`}>
                  <div className="flex items-start gap-2">
                    {comparison.winner === 'http' && (
                      <span className="text-blue-500 text-lg flex-shrink-0">✓</span>
                    )}
                    <EditableText
                      contentKey={comparison.httpKey}
                      as="span"
                      className="text-gray-700"
                    />
                  </div>
                </td>
                <td className={`py-4 px-6 ${
                  comparison.winner === 'websocket'
                    ? 'bg-green-50 border-l-4 border-green-500'
                    : ''
                }`}>
                  <div className="flex items-start gap-2">
                    {comparison.winner === 'websocket' && (
                      <span className="text-green-500 text-lg flex-shrink-0">✓</span>
                    )}
                    <EditableText
                      contentKey={comparison.websocketKey}
                      as="span"
                      className="text-gray-700"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </RevealablePanel>

      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🌐</span>
            <EditableText
              contentKey="comparison.httpWinsTitle"
              as="h3"
              className="text-xl font-bold text-gray-900"
            />
          </div>
          <ul className="space-y-2 text-gray-700">
            <li>
              <EditableText
                contentKey="comparison.httpWin1"
                as="span"
                className="text-gray-700"
              />
            </li>
            <li>
              <EditableText
                contentKey="comparison.httpWin2"
                as="span"
                className="text-gray-700"
              />
            </li>
            <li>
              <EditableText
                contentKey="comparison.httpWin3"
                as="span"
                className="text-gray-700"
              />
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">⚡</span>
            <EditableText
              contentKey="comparison.wsWinsTitle"
              as="h3"
              className="text-xl font-bold text-gray-900"
            />
          </div>
          <ul className="space-y-2 text-gray-700">
            <li>
              <EditableText
                contentKey="comparison.wsWin1"
                as="span"
                className="text-gray-700"
              />
            </li>
            <li>
              <EditableText
                contentKey="comparison.wsWin2"
                as="span"
                className="text-gray-700"
              />
            </li>
            <li>
              <EditableText
                contentKey="comparison.wsWin3"
                as="span"
                className="text-gray-700"
              />
            </li>
          </ul>
        </div>
      </RevealablePanel>
    </div>
  );
}
