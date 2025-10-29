'use client';

import { useEffect } from 'react';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function WebSocketAdvancedSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(3);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-3 text-center">
        WebSocket : Fonctionnalités Avancées
      </h2>
      <p className="text-lg text-gray-600 text-center mb-8">
        Subprotocoles et Extensions pour étendre les capacités de WebSocket
      </p>

      {/* Subprotocols Introduction */}
      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-purple-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🔌</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            1. Subprotocoles WebSocket
          </h3>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 border-l-4 border-purple-500">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">Qu&apos;est-ce qu&apos;un subprotocole ?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Un <strong>subprotocole</strong> est une convention applicative qui définit comment structurer et interpréter les messages WebSocket.
              Il permet de standardiser la communication au niveau applicatif.
            </p>
            <div className="bg-purple-50 rounded p-4 border border-purple-200">
              <p className="text-sm text-purple-900">
                💡 <strong>Analogie :</strong> WebSocket = le téléphone, Subprotocole = la langue parlée (français, anglais...)
              </p>
            </div>
          </div>

          {/* Handshake with subprotocol */}
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-4">Négociation lors du Handshake</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded p-4 border-l-4 border-blue-500">
                <p className="font-semibold text-gray-900 mb-2 text-sm">Client propose</p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-gray-100">
                  <div className="text-green-400">GET /chat HTTP/1.1</div>
                  <div className="text-purple-400">Sec-WebSocket-Protocol: chat, superchat</div>
                </div>
              </div>
              <div className="bg-white rounded p-4 border-l-4 border-green-500">
                <p className="font-semibold text-gray-900 mb-2 text-sm">Serveur accepte</p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-gray-100">
                  <div className="text-green-400">HTTP/1.1 101 Switching Protocols</div>
                  <div className="text-purple-400">Sec-WebSocket-Protocol: chat</div>
                </div>
              </div>
            </div>
          </div>

          {/* Popular subprotocols */}
          <div className="space-y-3">
            <h4 className="font-bold text-gray-900">Exemples de Subprotocoles Populaires</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-5 border-l-4 border-blue-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono font-bold">STOMP</code>
                  <span className="text-xs text-gray-500">(Simple Text Oriented Messaging Protocol)</span>
                </div>
                <p className="text-sm text-gray-600">
                  Protocole de messagerie orienté texte. Utilisé pour les systèmes de messaging (ActiveMQ, RabbitMQ).
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 border-l-4 border-teal-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-teal-100 px-2 py-1 rounded text-xs font-mono font-bold">WAMP</code>
                  <span className="text-xs text-gray-500">(Web Application Messaging Protocol)</span>
                </div>
                <p className="text-sm text-gray-600">
                  Protocole pour RPC (Remote Procedure Call) et Pub/Sub. Permet d&apos;appeler des fonctions à distance.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 border-l-4 border-orange-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-orange-100 px-2 py-1 rounded text-xs font-mono font-bold">MQTT</code>
                  <span className="text-xs text-gray-500">(Message Queuing Telemetry Transport)</span>
                </div>
                <p className="text-sm text-gray-600">
                  Protocole léger pour l&apos;IoT. Optimisé pour les réseaux à faible bande passante.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 border-l-4 border-purple-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-purple-100 px-2 py-1 rounded text-xs font-mono font-bold">GraphQL</code>
                  <span className="text-xs text-gray-500">(GraphQL over WebSocket)</span>
                </div>
                <p className="text-sm text-gray-600">
                  Permet les subscriptions GraphQL en temps réel (Apollo, Relay).
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 border-l-4 border-red-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-red-100 px-2 py-1 rounded text-xs font-mono font-bold">FHIR / HL7</code>
                  <span className="text-xs text-gray-500">(eHealth Protocols)</span>
                </div>
                <p className="text-sm text-gray-600">
                  Échange de données médicales en temps réel. Transmission de ressources FHIR (Patient, Observation...) ou messages HL7 v2/v3.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 border-l-4 border-pink-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-pink-100 px-2 py-1 rounded text-xs font-mono font-bold">DICOM</code>
                  <span className="text-xs text-gray-500">(Medical Imaging)</span>
                </div>
                <p className="text-sm text-gray-600">
                  Streaming d&apos;images médicales en temps réel. Utilisé pour la télémédecine et l&apos;analyse d&apos;images.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealablePanel>

      {/* Extensions */}
      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 shadow-lg border-2 border-cyan-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🧩</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            2. Extensions WebSocket
          </h3>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 border-l-4 border-cyan-500">
            <h4 className="font-bold text-gray-900 mb-3 text-lg">Qu&apos;est-ce qu&apos;une extension ?</h4>
            <p className="text-gray-700 leading-relaxed mb-4">
              Une <strong>extension</strong> modifie le protocole WebSocket lui-même (au niveau des frames).
              Elle peut ajouter des fonctionnalités comme la compression, le multiplexing, etc.
            </p>
            <div className="bg-cyan-50 rounded p-4 border border-cyan-200">
              <p className="text-sm text-cyan-900">
                ⚙️ <strong>Différence :</strong> Subprotocole = niveau application (messages), Extension = niveau protocole (frames)
              </p>
            </div>
          </div>

          {/* Extension negotiation */}
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-4">Négociation d&apos;Extension</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded p-4 border-l-4 border-blue-500">
                <p className="font-semibold text-gray-900 mb-2 text-sm">Client demande</p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-gray-100">
                  <div className="text-green-400">GET /chat HTTP/1.1</div>
                  <div className="text-cyan-400">Sec-WebSocket-Extensions: permessage-deflate</div>
                </div>
              </div>
              <div className="bg-white rounded p-4 border-l-4 border-green-500">
                <p className="font-semibold text-gray-900 mb-2 text-sm">Serveur active</p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-gray-100">
                  <div className="text-green-400">HTTP/1.1 101 Switching Protocols</div>
                  <div className="text-cyan-400">Sec-WebSocket-Extensions: permessage-deflate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Popular extensions */}
          <div className="space-y-3">
            <h4 className="font-bold text-gray-900">Extensions Principales</h4>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-5 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono font-bold">permessage-deflate</code>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-semibold">✓ Largement supporté</span>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Compression des messages</strong> - Compresse chaque frame WebSocket avec l&apos;algorithme DEFLATE (zlib).
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="bg-green-50 rounded p-3 border border-green-200">
                    <p className="font-semibold text-green-900 mb-1">✓ Avantages</p>
                    <ul className="space-y-1 text-green-800">
                      <li>• Réduit la bande passante (30-70%)</li>
                      <li>• Améliore les performances sur réseau lent</li>
                      <li>• Transparent pour l&apos;application</li>
                    </ul>
                  </div>
                  <div className="bg-orange-50 rounded p-3 border border-orange-200">
                    <p className="font-semibold text-orange-900 mb-1">⚠️ Inconvénients</p>
                    <ul className="space-y-1 text-orange-800">
                      <li>• Augmente l&apos;usage CPU</li>
                      <li>• Latence légèrement accrue</li>
                      <li>• Moins efficace pour petits messages</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-5 border-l-4 border-purple-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-purple-100 px-2 py-1 rounded text-xs font-mono font-bold">permessage-bzip2</code>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">Moins courant</span>
                </div>
                <p className="text-sm text-gray-600">
                  Compression avec bzip2. Meilleur taux de compression que DEFLATE mais plus lent.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 border-l-4 border-teal-500">
                <div className="flex items-center gap-2 mb-2">
                  <code className="bg-teal-100 px-2 py-1 rounded text-xs font-mono font-bold">multiplexing</code>
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Draft / Expérimental</span>
                </div>
                <p className="text-sm text-gray-600">
                  Permet d&apos;ouvrir plusieurs canaux logiques sur une seule connexion WebSocket physique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealablePanel>

      {/* Usage Examples */}
      <RevealablePanel
        isVisible={isPanelVisible(2)}
        className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">💻</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            3. Exemples d&apos;Utilisation
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Client side */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-blue-500">🌐</span> Client JavaScript
              </h4>
              <div className="bg-gray-900 rounded p-4 text-xs font-mono text-gray-100 overflow-x-auto">
                <div className="text-gray-400">// Avec subprotocole</div>
                <div>
                  <span className="text-blue-400">const</span>
                  <span className="text-white"> ws = </span>
                  <span className="text-blue-400">new</span>
                  <span className="text-yellow-300"> WebSocket</span>
                  <span className="text-white">(</span>
                </div>
                <div className="ml-4">
                  <span className="text-green-400">&apos;wss://example.com/chat&apos;</span>
                  <span className="text-white">,</span>
                </div>
                <div className="ml-4">
                  <span className="text-white">[</span>
                  <span className="text-green-400">&apos;chat&apos;</span>
                  <span className="text-white">, </span>
                  <span className="text-green-400">&apos;superchat&apos;</span>
                  <span className="text-white">]</span>
                </div>
                <div className="text-white">);</div>
                <div className="mt-2 text-gray-400">// Vérifier le subprotocole accepté</div>
                <div>
                  <span className="text-white">ws.</span>
                  <span className="text-yellow-300">addEventListener</span>
                  <span className="text-white">(</span>
                  <span className="text-green-400">&apos;open&apos;</span>
                  <span className="text-white">, () =&gt; {"{"}</span>
                </div>
                <div className="ml-4">
                  <span className="text-white">console.</span>
                  <span className="text-yellow-300">log</span>
                  <span className="text-white">(ws.protocol);</span>
                </div>
                <div className="text-white">{"}"});</div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Le navigateur gère automatiquement les extensions (compression).
              </p>
            </div>
          </div>

          {/* Server side */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-5 border border-green-200">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-green-500">🖥️</span> Serveur (Java JEE)
              </h4>
              <div className="bg-gray-900 rounded p-4 text-xs font-mono text-gray-100 overflow-x-auto">
                <div className="text-gray-400">// Endpoint avec subprotocole et extension</div>
                <div>
                  <span className="text-purple-400">@ServerEndpoint</span>
                  <span className="text-white">(</span>
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">value =</span>
                  <span className="text-green-400"> &quot;/chat&quot;</span>
                  <span className="text-white">,</span>
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">subprotocols =</span>
                  <span className="text-white"> {"{"}</span>
                  <span className="text-green-400">&quot;chat&quot;</span>
                  <span className="text-white">, </span>
                  <span className="text-green-400">&quot;fhir&quot;</span>
                  <span className="text-white">{"}"}</span>
                </div>
                <div className="text-white">)</div>
                <div>
                  <span className="text-blue-400">public class</span>
                  <span className="text-yellow-300"> ChatEndpoint</span>
                  <span className="text-white"> {"{"}</span>
                </div>
                <div className="ml-4 mt-2">
                  <span className="text-purple-400">@OnOpen</span>
                </div>
                <div className="ml-4">
                  <span className="text-blue-400">public void</span>
                  <span className="text-yellow-300"> onOpen</span>
                  <span className="text-white">(Session session) {"{"}</span>
                </div>
                <div className="ml-8 text-gray-400">// Vérifier le subprotocole négocié</div>
                <div className="ml-8">
                  <span className="text-white">String protocol = session.</span>
                  <span className="text-yellow-300">getNegotiatedSubprotocol</span>
                  <span className="text-white">();</span>
                </div>
                <div className="ml-8 text-gray-400">// Extension de compression activée auto</div>
                <div className="ml-4 text-white">{"}"}</div>
                <div className="text-white">{"}"}</div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Les extensions (compression) sont gérées automatiquement par le conteneur JEE (Tomcat, WildFly, Quarkus).
              </p>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
            <h5 className="font-bold text-purple-900 mb-2">🔌 Quand utiliser un Subprotocole ?</h5>
            <ul className="text-sm text-purple-800 space-y-1">
              <li>• Standard de communication partagé</li>
              <li>• Interopérabilité entre clients/serveurs</li>
              <li>• Framework de messaging (STOMP, MQTT)</li>
            </ul>
          </div>
          <div className="bg-cyan-50 rounded-lg p-4 border-l-4 border-cyan-500">
            <h5 className="font-bold text-cyan-900 mb-2">🧩 Quand utiliser une Extension ?</h5>
            <ul className="text-sm text-cyan-800 space-y-1">
              <li>• Optimisation de la bande passante</li>
              <li>• Messages volumineux et répétitifs</li>
              <li>• Amélioration automatique des performances</li>
            </ul>
          </div>
        </div>
      </RevealablePanel>
    </div>
  );
}
