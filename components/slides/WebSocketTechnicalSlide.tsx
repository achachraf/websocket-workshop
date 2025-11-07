'use client';

import { useEffect } from 'react';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WebSocketTechnicalSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(4);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-3 text-center">
        WebSocket : Détails Techniques
      </h2>
      <p className="text-lg text-gray-600 text-center mb-8">
        Comment fonctionne WebSocket sous le capot ?
      </p>

      {/* HTTP Handshake */}
      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🤝</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            1. Le Handshake HTTP (Upgrade)
          </h3>
        </div>

        <p className="text-gray-700 mb-4 leading-relaxed">
          La connexion WebSocket commence toujours par une <strong>requête HTTP classique</strong>, puis demande un "upgrade" vers le protocole WebSocket.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Client Request */}
          <div className="bg-white rounded-lg p-5 border-l-4 border-blue-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-blue-500">→</span> Requête Client
            </h4>
            <div className="bg-gray-100 rounded p-4 text-xs font-mono text-gray-900 overflow-x-auto border border-gray-300">
              <div className="text-green-600 font-semibold">GET /chat HTTP/1.1</div>
              <div className="text-yellow-700 font-semibold">Host: example.com</div>
              <div className="text-purple-600 font-semibold">Upgrade: websocket</div>
              <div className="text-purple-600 font-semibold">Connection: Upgrade</div>
              <div className="text-cyan-700 font-semibold">Sec-WebSocket-Key: x3JJHMbDL1...</div>
              <div className="text-cyan-700 font-semibold">Sec-WebSocket-Version: 13</div>
            </div>
            <div className="mt-3 space-y-2 text-sm text-gray-600">
              <p>• <strong>Upgrade:</strong> Demande de passer à WebSocket</p>
              <p>• <strong>Sec-WebSocket-Key:</strong> Clé unique pour sécurité</p>
              <p>• <strong>Version 13:</strong> Version du protocole WebSocket</p>
            </div>
          </div>

          {/* Server Response */}
          <div className="bg-white rounded-lg p-5 border-l-4 border-green-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-green-500">←</span> Réponse Serveur
            </h4>
            <div className="bg-gray-100 rounded p-4 text-xs font-mono text-gray-900 overflow-x-auto border border-gray-300">
              <div className="text-green-600 font-semibold">HTTP/1.1 101 Switching Protocols</div>
              <div className="text-purple-600 font-semibold">Upgrade: websocket</div>
              <div className="text-purple-600 font-semibold">Connection: Upgrade</div>
              <div className="text-cyan-700 font-semibold">Sec-WebSocket-Accept: HSmrc0s...</div>
            </div>
            <div className="mt-3 space-y-2 text-sm text-gray-600">
              <p>• <strong>101:</strong> Code HTTP = protocole changé ✓</p>
              <p>• <strong>Accept:</strong> Validation de la clé client</p>
              <p>• <strong>Connexion établie!</strong> Plus de HTTP maintenant</p>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-blue-100 rounded-lg p-4 border border-blue-300">
          <p className="text-blue-900 text-sm">
            <strong>💡 Point clé :</strong> Après le code 101, la connexion TCP reste ouverte et devient une connexion WebSocket pure. Plus de headers HTTP !
          </p>
        </div>
      </RevealablePanel>

      {/* WebSocket Frames */}
      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">📦</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            2. Les Frames WebSocket
          </h3>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Une fois la connexion établie, les données sont échangées sous forme de <strong>frames</strong> (trames) ultra-légères.
        </p>

        <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
          <h4 className="font-bold text-gray-900 mb-4">Structure d'une Frame</h4>
          <div className="grid grid-cols-8 gap-2 text-center text-xs mb-4">
            <div className="bg-purple-200 p-3 rounded font-mono font-bold">FIN</div>
            <div className="bg-purple-200 p-3 rounded font-mono font-bold">RSV</div>
            <div className="bg-blue-200 p-3 rounded font-mono font-bold">OPCODE</div>
            <div className="bg-green-200 p-3 rounded font-mono font-bold">MASK</div>
            <div className="bg-yellow-200 p-3 rounded font-mono font-bold col-span-2">LENGTH</div>
            <div className="bg-orange-200 p-3 rounded font-mono font-bold col-span-2">PAYLOAD</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-700">
                <strong className="text-purple-600">FIN:</strong> Dernier fragment ? (1 bit)
              </p>
              <p className="text-gray-700">
                <strong className="text-purple-600">RSV:</strong> Bits réservés pour extensions (3 bits)
              </p>
              <p className="text-gray-700">
                <strong className="text-blue-600">OPCODE:</strong> Type de frame (4 bits)
              </p>
              <p className="text-gray-700">
                <strong className="text-green-600">MASK:</strong> Données masquées ? (1 bit)
              </p>
            </div>
            <div>
              <p className="text-gray-700">
                <strong className="text-yellow-600">LENGTH:</strong> Taille du payload (7-63 bits)
              </p>
              <p className="text-gray-700">
                <strong className="text-orange-600">PAYLOAD:</strong> Les données réelles
              </p>
            </div>
          </div>
        </div>

        <div className="bg-teal-50 rounded-lg p-4 border border-teal-300">
          <p className="text-teal-900 text-sm">
            <strong>⚡ Efficacité :</strong> Header d'une frame = minimum 2 octets, jusqu'à 14 octets pour les très gros payloads (vs 400+ octets pour HTTP) !
          </p>
        </div>
      </RevealablePanel>

      {/* Frame Types */}
      <RevealablePanel
        isVisible={isPanelVisible(2)}
        className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🏷️</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            3. Types de Frames (OPCODE)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-5 border-l-4 border-blue-500">
            <div className="flex items-center gap-2 mb-2">
              <code className="bg-blue-200 px-2 py-1 rounded text-xs font-bold">0x1</code>
              <h4 className="font-bold text-gray-900">Text</h4>
            </div>
            <p className="text-sm text-gray-600">
              Données texte en UTF-8 (JSON, messages...)
            </p>
          </div>

          <div className="bg-purple-50 rounded-lg p-5 border-l-4 border-purple-500">
            <div className="flex items-center gap-2 mb-2">
              <code className="bg-purple-200 px-2 py-1 rounded text-xs font-bold">0x2</code>
              <h4 className="font-bold text-gray-900">Binary</h4>
            </div>
            <p className="text-sm text-gray-600">
              Données binaires (images, fichiers...)
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-5 border-l-4 border-green-500">
            <div className="flex items-center gap-2 mb-2">
              <code className="bg-green-200 px-2 py-1 rounded text-xs font-bold">0x8</code>
              <h4 className="font-bold text-gray-900">Close</h4>
            </div>
            <p className="text-sm text-gray-600">
              Fermeture de connexion propre
            </p>
          </div>

          <div className="bg-yellow-50 rounded-lg p-5 border-l-4 border-yellow-500">
            <div className="flex items-center gap-2 mb-2">
              <code className="bg-yellow-200 px-2 py-1 rounded text-xs font-bold">0x9</code>
              <h4 className="font-bold text-gray-900">Ping</h4>
            </div>
            <p className="text-sm text-gray-600">
              Test de connexion (heartbeat)
            </p>
          </div>

          <div className="bg-orange-50 rounded-lg p-5 border-l-4 border-orange-500">
            <div className="flex items-center gap-2 mb-2">
              <code className="bg-orange-200 px-2 py-1 rounded text-xs font-bold">0xA</code>
              <h4 className="font-bold text-gray-900">Pong</h4>
            </div>
            <p className="text-sm text-gray-600">
              Réponse au Ping (connexion OK)
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-5 border-l-4 border-gray-500">
            <div className="flex items-center gap-2 mb-2">
              <code className="bg-gray-200 px-2 py-1 rounded text-xs font-bold">0x0</code>
              <h4 className="font-bold text-gray-900">Continue</h4>
            </div>
            <p className="text-sm text-gray-600">
              Suite d'un message fragmenté
            </p>
          </div>
        </div>
      </RevealablePanel>

      {/* Data Flow */}
      <RevealablePanel
        isVisible={isPanelVisible(3)}
        className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-8 shadow-lg border-2 border-teal-200"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🔄</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            4. Flux de Données
          </h3>
        </div>

        <div className="space-y-6">
          {/* Flow diagram */}
          <div className="bg-white rounded-lg p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-3xl">💻</span>
                </div>
                <p className="font-bold text-gray-900">Client</p>
              </div>

              <div className="flex-1 flex flex-col items-center gap-4 px-8">
                <div className="w-full">
                  <div className="flex items-center justify-center gap-2 text-sm text-blue-600">
                    <div className="flex-1 h-1 bg-blue-400 rounded"></div>
                    <span className="font-mono bg-blue-100 px-3 py-1 rounded">Frame: Text</span>
                    <div className="text-xl">→</div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-center gap-2 text-sm text-teal-600">
                    <div className="text-xl">←</div>
                    <span className="font-mono bg-teal-100 px-3 py-1 rounded">Frame: Text</span>
                    <div className="flex-1 h-1 bg-teal-400 rounded"></div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-center gap-2 text-sm text-blue-600">
                    <div className="flex-1 h-1 bg-blue-400 rounded"></div>
                    <span className="font-mono bg-blue-100 px-3 py-1 rounded">Frame: Binary</span>
                    <div className="text-xl">→</div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-center gap-2 text-sm text-yellow-600">
                    <div className="text-xl">←</div>
                    <span className="font-mono bg-yellow-100 px-3 py-1 rounded">Frame: Ping</span>
                    <div className="flex-1 h-1 bg-yellow-400 rounded"></div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-3xl">🖥️</span>
                </div>
                <p className="font-bold text-gray-900">Serveur</p>
              </div>
            </div>
          </div>

          {/* Key advantages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border-l-4 border-teal-500">
              <h4 className="font-bold text-gray-900 mb-2">⚡ Ultra-Rapide</h4>
              <p className="text-sm text-gray-600">
                Headers de 2-14 octets selon taille, latence minimale (1-5ms)
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border-l-4 border-teal-500">
              <h4 className="font-bold text-gray-900 mb-2">🔄 Bidirectionnel</h4>
              <p className="text-sm text-gray-600">
                Client et serveur envoient des frames à tout moment
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border-l-4 border-teal-500">
              <h4 className="font-bold text-gray-900 mb-2">📦 Flexible</h4>
              <p className="text-sm text-gray-600">
                Support texte (UTF-8) et binaire, fragmentation possible
              </p>
            </div>
          </div>
        </div>
      </RevealablePanel>
    </div>
  );
}
