'use client';

import { useEffect } from 'react';
import RevealablePanel from '../RevealablePanel';
import { useSlideActions } from '@/context/SlideActionsContext';

export default function PingPongSlide() {
  const { currentActionIndex, setTotalActions } = useSlideActions();

  useEffect(() => {
    setTotalActions(3);
  }, [setTotalActions]);

  const isPanelVisible = (panelIndex: number) => currentActionIndex > panelIndex;

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-3 text-center">
        Ping/Pong : Usage et Limitations
      </h2>
      <p className="text-lg text-gray-600 text-center mb-8">
        Comprendre la différence entre ping/pong protocole et heartbeats applicatifs
      </p>

      {/* Protocol Ping/Pong */}
      <RevealablePanel
        isVisible={isPanelVisible(0)}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg border-2 border-blue-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🏓</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            1. Ping/Pong Protocole WebSocket
          </h3>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Les frames <strong>Ping (0x9)</strong> et <strong>Pong (0xA)</strong> sont gérées automatiquement
          par la couche protocole WebSocket. Elles vérifient que la connexion TCP est vivante.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg p-5 border-l-4 border-blue-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-blue-500">✓</span> Ce que Ping/Pong vérifie
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• La connexion TCP est active</li>
              <li>• Le réseau n&apos;est pas coupé</li>
              <li>• Pas de timeout d&apos;inactivité (idle timeout)</li>
              <li>• Les proxies/firewalls laissent passer</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-5 border-l-4 border-red-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-red-500">✗</span> Ce que Ping/Pong NE vérifie PAS
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• L&apos;application est responsive</li>
              <li>• Le backend traite les requêtes</li>
              <li>• Pas de thread bloqué/deadlock</li>
              <li>• Event loop non gelée</li>
            </ul>
          </div>
        </div>

        <div className="bg-blue-100 rounded-lg p-4 border border-blue-300">
          <p className="text-blue-900 text-sm">
            <strong>💡 Point clé :</strong> Ping/Pong = vérification au niveau RÉSEAU,
            gérée automatiquement par le protocole WebSocket, sans intervention de votre code.
          </p>
        </div>
      </RevealablePanel>

      {/* Applicative Heartbeats */}
      <RevealablePanel
        isVisible={isPanelVisible(1)}
        className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-8 shadow-lg border-2 border-green-200 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">💚</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            2. Heartbeats Applicatifs
          </h3>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Les <strong>heartbeats applicatifs</strong> sont des messages personnalisés (ex: {`{"type": "ping"}`})
          traités par VOTRE code. Ils vérifient que l&apos;application elle-même fonctionne correctement.
        </p>

        <div className="bg-white rounded-lg p-6 mb-6">
          <h4 className="font-bold text-gray-900 mb-4">Exemple de Heartbeat Applicatif</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <p className="text-xs font-bold text-gray-700 mb-2">Client envoie :</p>
              <div className="bg-gray-100 rounded p-3 text-xs font-mono text-gray-900 border border-gray-300">
                <div className="text-green-600 font-semibold">{`{"type": "app_ping", "timestamp": 1234567890}`}</div>
              </div>
            </div>
            <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
              <p className="text-xs font-bold text-gray-700 mb-2">Serveur répond :</p>
              <div className="bg-gray-100 rounded p-3 text-xs font-mono text-gray-900 border border-gray-300">
                <div className="text-teal-700 font-semibold">{`{"type": "app_pong", "timestamp": 1234567891}`}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-5 border-l-4 border-green-500">
            <h4 className="font-bold text-gray-900 mb-3">✓ Ce que ça détecte</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Thread gelé / deadlock</li>
              <li>• Event loop bloquée</li>
              <li>• Backend en panne</li>
              <li>• Application non responsive</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg p-5 border-l-4 border-green-500">
            <h4 className="font-bold text-gray-900 mb-3">⚙️ Caractéristiques</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Traité par votre code</li>
              <li>• Logique applicative</li>
              <li>• Personnalisable</li>
              <li>• Peut inclure des métriques</li>
            </ul>
          </div>
        </div>
      </RevealablePanel>

      {/* Best Practices */}
      <RevealablePanel
        isVisible={isPanelVisible(2)}
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 shadow-lg border-2 border-purple-200"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">🎯</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            3. Utiliser les Deux en Production
          </h3>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Les systèmes réels utilisent <strong>les deux mécanismes</strong> pour garantir une véritable
          disponibilité de bout en bout (end-to-end liveness).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg p-6 border-l-4 border-blue-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">🏓</span>
              Ping/Pong Protocole
            </h4>
            <p className="text-sm text-gray-700 mb-3">
              <strong>Usage :</strong> Détecter les problèmes réseau
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Coupures réseau</li>
              <li>• Timeouts d&apos;inactivité</li>
              <li>• Proxies qui ferment les connexions</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-6 border-l-4 border-green-500">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">💚</span>
              Heartbeats Applicatifs
            </h4>
            <p className="text-sm text-gray-700 mb-3">
              <strong>Usage :</strong> Vérifier la santé applicative
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Backend gelé ou en panne</li>
              <li>• Thread bloqués</li>
              <li>• Event loop non responsive</li>
            </ul>
          </div>
        </div>

        <div className="bg-purple-100 rounded-lg p-5 border border-purple-300">
          <h4 className="font-bold text-purple-900 mb-3">🎯 Recommandations</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-purple-900 mb-2">
                <strong>Ping/Pong (automatique) :</strong>
              </p>
              <ul className="space-y-1 text-purple-800">
                <li>• Intervalle : 30-60 secondes</li>
                <li>• Géré par le client/serveur WS</li>
              </ul>
            </div>
            <div>
              <p className="text-purple-900 mb-2">
                <strong>Heartbeat applicatif :</strong>
              </p>
              <ul className="space-y-1 text-purple-800">
                <li>• Intervalle : 10-30 secondes</li>
                <li>• Implémenté dans votre code</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg p-4 border border-gray-300">
          <p className="text-gray-900 text-center font-semibold">
            🔥 Les deux ensemble = Véritable disponibilité end-to-end
          </p>
        </div>
      </RevealablePanel>
    </div>
  );
}
