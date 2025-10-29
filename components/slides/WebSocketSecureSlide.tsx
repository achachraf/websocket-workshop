'use client';

import { useEffect } from 'react';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WebSocketSecureSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(4);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-3 text-center">
        WSS : WebSocket Secure
      </h2>
      <p className="text-lg text-gray-600 text-center mb-8">
        TLS/SSL pour des communications WebSocket chiffrées
      </p>

      {/* WSS Introduction */}
      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg border-2 border-green-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🔒</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            1. Qu'est-ce que WSS ?
          </h3>
        </div>

        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed text-lg">
            <strong>WSS</strong> (WebSocket Secure) est simplement WebSocket qui fonctionne sur une connexion <strong>TLS/SSL</strong>, tout comme HTTPS est HTTP sur TLS/SSL.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* WS (non sécurisé) */}
            <div className="bg-white rounded-lg p-6 border-l-4 border-orange-500">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-orange-500">⚠️</span> WS (Non Sécurisé)
              </h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">
                  <code className="bg-orange-100 px-2 py-1 rounded text-xs font-mono">ws://example.com/chat</code>
                </p>
                <p className="text-gray-600">• Communication en clair (non chiffrée)</p>
                <p className="text-gray-600">• Vulnérable aux écoutes (sniffing)</p>
                <p className="text-gray-600">• Données visibles sur le réseau</p>
                <p className="text-gray-600">• ⚠️ Ne jamais utiliser en production</p>
              </div>
            </div>

            {/* WSS (sécurisé) */}
            <div className="bg-white rounded-lg p-6 border-l-4 border-green-500">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-green-500">✅</span> WSS (Sécurisé)
              </h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">
                  <code className="bg-green-100 px-2 py-1 rounded text-xs font-mono">wss://example.com/chat</code>
                </p>
                <p className="text-gray-600">• Communication chiffrée (TLS/SSL)</p>
                <p className="text-gray-600">• Protection contre l'écoute</p>
                <p className="text-gray-600">• Données illisibles sur le réseau</p>
                <p className="text-gray-600">• ✅ À utiliser en production</p>
              </div>
            </div>
          </div>

          <div className="bg-green-100 rounded-lg p-4 border border-green-300 mt-4">
            <p className="text-green-900 font-semibold">
              📌 <strong>Règle d'or :</strong> Utilisez toujours <code className="bg-green-200 px-2 py-1 rounded">wss://</code> en production, jamais <code className="bg-orange-200 px-2 py-1 rounded">ws://</code>
            </p>
          </div>
        </div>
      </RevealablePanel>

      {/* TLS: Same for HTTPS and WSS */}
      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="bg-white rounded-xl p-8 shadow-lg border-2 border-blue-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🔐</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            2. TLS pour HTTPS vs WSS : Aucune Différence !
          </h3>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500 mb-6">
          <p className="text-lg text-blue-900 font-semibold mb-3">
            🎯 Point Important : Le chiffrement TLS/SSL fonctionne <strong>exactement de la même manière</strong> pour HTTPS et WSS.
          </p>
          <p className="text-blue-800">
            Il n'y a <strong>aucune différence technique</strong> dans la couche TLS utilisée. C'est la même couche de sécurité, les mêmes certificats, les mêmes algorithmes de chiffrement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* HTTPS */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6">
            <h4 className="font-bold text-gray-900 mb-4 text-lg">HTTPS</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Handshake TLS</p>
                  <p className="text-gray-600">Échange de certificat et clés</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Canal chiffré établi</p>
                  <p className="text-gray-600">Communication HTTP chiffrée</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Requêtes/Réponses</p>
                  <p className="text-gray-600">HTTP standard sur TLS</p>
                </div>
              </div>
            </div>
          </div>

          {/* WSS */}
          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-6">
            <h4 className="font-bold text-gray-900 mb-4 text-lg">WSS</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Handshake TLS</p>
                  <p className="text-gray-600">Échange de certificat et clés (identique)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Canal chiffré établi</p>
                  <p className="text-gray-600">HTTP Upgrade chiffré vers WebSocket</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">Frames WebSocket</p>
                  <p className="text-gray-600">WebSocket frames sur TLS</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg p-5 border border-gray-200">
          <h5 className="font-bold text-gray-900 mb-3">Ce qui est identique :</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <p className="text-gray-700">✓ Mêmes certificats SSL/TLS (*.pem, *.crt)</p>
            <p className="text-gray-700">✓ Même port (443 par défaut)</p>
            <p className="text-gray-700">✓ Mêmes algorithmes de chiffrement (AES, RSA...)</p>
            <p className="text-gray-700">✓ Même validation de certificat</p>
            <p className="text-gray-700">✓ Même chaîne de confiance (CA)</p>
            <p className="text-gray-700">✓ Même niveau de sécurité</p>
          </div>
        </div>
      </RevealablePanel>

      {/* Handshake Process */}
      <RevealablePanel
        isVisible={isPanelVisible(2)}
        className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🤝</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            3. Processus de Connexion WSS
          </h3>
        </div>

        <div className="space-y-6">
          {/* Step by step */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-teal-500"></div>

            <div className="space-y-6 relative">
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold shadow-lg z-10">
                  1
                </div>
                <div className="flex-1 bg-indigo-50 rounded-lg p-5 border border-indigo-200">
                  <h4 className="font-bold text-gray-900 mb-2">Connexion TCP</h4>
                  <p className="text-sm text-gray-700">
                    Le client établit une connexion TCP classique avec le serveur sur le port 443 (par défaut pour WSS)
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold shadow-lg z-10">
                  2
                </div>
                <div className="flex-1 bg-purple-50 rounded-lg p-5 border border-purple-200">
                  <h4 className="font-bold text-gray-900 mb-2">Handshake TLS/SSL</h4>
                  <p className="text-sm text-gray-700 mb-2">
                    Négociation TLS : échange de certificat, validation, génération de clés de session
                  </p>
                  <code className="text-xs bg-purple-100 px-2 py-1 rounded">ClientHello → ServerHello → Certificate → KeyExchange → Finished</code>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold shadow-lg z-10">
                  3
                </div>
                <div className="flex-1 bg-blue-50 rounded-lg p-5 border border-blue-200">
                  <h4 className="font-bold text-gray-900 mb-2">HTTP Upgrade (chiffré)</h4>
                  <p className="text-sm text-gray-700 mb-2">
                    Sur le canal TLS établi, le client envoie la requête HTTP Upgrade vers WebSocket
                  </p>
                  <div className="bg-gray-900 rounded p-3 text-xs font-mono text-gray-100">
                    <div className="text-green-400">GET /chat HTTP/1.1</div>
                    <div className="text-purple-400">Upgrade: websocket</div>
                    <div className="text-yellow-300">[Tout est chiffré par TLS]</div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold shadow-lg z-10">
                  4
                </div>
                <div className="flex-1 bg-teal-50 rounded-lg p-5 border border-teal-200">
                  <h4 className="font-bold text-gray-900 mb-2">WebSocket Sécurisé Établi</h4>
                  <p className="text-sm text-gray-700">
                    Connexion WSS active ! Toutes les frames WebSocket sont maintenant chiffrées par TLS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealablePanel>

    </div>
  );
}
