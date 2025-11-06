'use client';

import { useEffect } from 'react';
import EditableText from '../EditableText';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WebSocketTLSSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(3);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-3 text-center">
        <EditableText
          contentKey="wsTLS.title"
          as="span"
          className="text-4xl font-bold text-gray-900"
        />
      </h2>
      <p className="text-lg text-gray-600 text-center mb-8">
        <EditableText
          contentKey="wsTLS.subtitle"
          as="span"
          className="text-lg text-gray-600"
        />
      </p>

      {/* Apache Role */}
      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🌐</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            <EditableText
              contentKey="wsTLS.roleTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
        </div>

        <div className="space-y-4">
          <EditableText
            contentKey="wsTLS.roleDesc"
            as="p"
            className="text-gray-700 leading-relaxed mb-4"
            multiline
          />

          <div className="bg-white rounded-lg p-6 border-l-4 border-blue-500">
            <h4 className="font-bold text-gray-900 mb-4">Flux de communication</h4>
            <div className="flex items-center justify-between text-center">
              <div className="flex-1">
                <div className="text-3xl mb-2">🌐</div>
                <p className="font-bold text-gray-900">Client</p>
                <code className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">wss://</code>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="text-blue-500 text-3xl">→</div>
              </div>
              <div className="flex-1">
                <div className="text-3xl mb-2">🔒</div>
                <p className="font-bold text-gray-900">Apache</p>
                <p className="text-xs text-gray-600">TLS terminaison</p>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="text-blue-500 text-3xl">→</div>
              </div>
              <div className="flex-1">
                <div className="text-3xl mb-2">🖥️</div>
                <p className="font-bold text-gray-900">Backend</p>
                <code className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">ws://</code>
              </div>
            </div>
          </div>
        </div>
      </RevealablePanel>

      {/* Apache Configuration */}
      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">⚙️</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            <EditableText
              contentKey="wsTLS.apacheTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
        </div>

        <EditableText
          contentKey="wsTLS.apacheIntro"
          as="p"
          className="text-gray-700 leading-relaxed mb-6"
          multiline
        />

        {/* Apache Config Code */}
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden mb-6">
          <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-xs text-gray-400 font-mono">
              apache-websocket-ssl.conf
            </span>
          </div>
          <div className="p-6 overflow-x-auto">
            <pre className="text-sm text-gray-100 font-mono leading-relaxed">
              <code>{`# VirtualHost HTTPS avec SSL
<VirtualHost *:443>
    ServerName example.com

    # SSL/TLS
    SSLEngine on
    SSLCertificateFile /path/to/cert.pem
    SSLCertificateKeyFile /path/to/privkey.pem

    # Proxy WebSocket
    ProxyPass /socket ws://localhost:8080/socket
    ProxyPassReverse /socket ws://localhost:8080/socket

    # Timeout pour connexions longues
    ProxyTimeout 3600
</VirtualHost>`}</code>
            </pre>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <p className="text-sm text-purple-900">
              <strong>📌 Points clés :</strong>
            </p>
            <ul className="mt-2 space-y-1 text-sm text-purple-800">
              <li className="flex gap-2">
                <span>→</span>
                <EditableText
                  contentKey="wsTLS.apachePoint1"
                  as="span"
                  className="text-purple-800"
                />
              </li>
              <li className="flex gap-2">
                <span>→</span>
                <EditableText
                  contentKey="wsTLS.apachePoint2"
                  as="span"
                  className="text-purple-800"
                />
              </li>
              <li className="flex gap-2">
                <span>→</span>
                <EditableText
                  contentKey="wsTLS.apachePoint3"
                  as="span"
                  className="text-purple-800"
                />
              </li>
            </ul>
          </div>
        </div>
      </RevealablePanel>

      {/* Testing & Verification */}
      <RevealablePanel
        isVisible={isPanelVisible(2)}
        className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-8 shadow-lg border-2 border-teal-200"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">✅</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            <EditableText
              contentKey="wsTLS.testTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h3>
        </div>

        <div className="space-y-4">
          <EditableText
            contentKey="wsTLS.testIntro"
            as="p"
            className="text-gray-700 leading-relaxed mb-4"
            multiline
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-5 border-l-4 border-teal-500">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-teal-600">🔍</span>
                <EditableText
                  contentKey="wsTLS.test1Title"
                  as="span"
                  className="font-bold text-gray-900"
                />
              </h4>
              <EditableText
                contentKey="wsTLS.test1Desc"
                as="p"
                className="text-sm text-gray-600"
                multiline
              />
            </div>

            <div className="bg-white rounded-lg p-5 border-l-4 border-teal-500">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-teal-600">📊</span>
                <EditableText
                  contentKey="wsTLS.test2Title"
                  as="span"
                  className="font-bold text-gray-900"
                />
              </h4>
              <EditableText
                contentKey="wsTLS.test2Desc"
                as="p"
                className="text-sm text-gray-600"
                multiline
              />
            </div>
          </div>

          <div className="bg-teal-100 rounded-lg p-4 border border-teal-300">
            <p className="text-teal-900 text-sm">
              <strong>⚠️ Attention :</strong> <EditableText
                contentKey="wsTLS.testWarning"
                as="span"
                className="text-teal-900 text-sm"
              />
            </p>
          </div>
        </div>
      </RevealablePanel>
    </div>
  );
}
