'use client';

import { useState } from 'react';
import EditableText from '../EditableText';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function JavaWebSocketSlide() {
  const [activeTab, setActiveTab] = useState<'server' | 'client' | 'config'>('server');

  const serverCode = `@ServerEndpoint("/chat")
public class ChatEndpoint {

    private static Set<Session> clients =
        Collections.synchronizedSet(new HashSet<>());

    @OnOpen
    public void onOpen(Session session) {
        clients.add(session);
        System.out.println("Connexion ouverte: " + session.getId());
    }

    @OnMessage
    public void onMessage(String message, Session session)
            throws IOException {
        System.out.println("Message reçu: " + message);

        // Broadcast à tous les clients
        synchronized(clients) {
            for (Session client : clients) {
                if (client.isOpen()) {
                    client.getBasicRemote()
                          .sendText(message);
                }
            }
        }
    }

    @OnClose
    public void onClose(Session session) {
        clients.remove(session);
        System.out.println("Connexion fermée: " + session.getId());
    }

    @OnError
    public void onError(Throwable error) {
        error.printStackTrace();
    }
}`;

  const clientCode = `@ClientEndpoint
public class ChatClient {

    private Session session;

    @OnOpen
    public void onOpen(Session session) {
        this.session = session;
        System.out.println("Connecté au serveur WebSocket");
    }

    @OnMessage
    public void onMessage(String message) {
        System.out.println("Message reçu du serveur: " + message);
    }

    @OnClose
    public void onClose(Session session, CloseReason reason) {
        System.out.println("Déconnecté: " + reason.getReasonPhrase());
    }

    public void sendMessage(String message) throws IOException {
        if (session != null && session.isOpen()) {
            session.getBasicRemote().sendText(message);
        }
    }
}

// Utilisation:
WebSocketContainer container =
    ContainerProvider.getWebSocketContainer();

String uri = "ws://localhost:8080/app/chat";
Session session = container.connectToServer(
    ChatClient.class,
    URI.create(uri)
);`;

  const configCode = `// pom.xml - Dépendances Quarkus
<!-- Recommandé: WebSocket Jakarta EE (standard JEE) -->
<dependency>
    <groupId>io.quarkus</groupId>
    <artifactId>quarkus-websockets</artifactId>
</dependency>

<!-- ⚠️ Alternative: quarkus-websockets-next -->
<dependency>
    <groupId>io.quarkus</groupId>
    <artifactId>quarkus-websockets-next</artifactId>
</dependency>

<!-- ATTENTION: Choisir UNE des deux options ci-dessus -->
<!-- quarkus-websockets suit le standard Jakarta WebSocket (JEE) -->
<!-- quarkus-websockets-next est propriétaire Quarkus, ne suit pas JEE -->

// application.properties (optionnel)
# Configuration WebSocket
quarkus.websocket.max-frame-size=65536
quarkus.websocket.dispatch-to-worker=true

# Configuration du serveur
quarkus.http.port=8080

// Notes sur Quarkus:
// - Les endpoints @ServerEndpoint sont auto-découverts
// - Support natif de WebSocket via Jakarta EE
// - Aucune configuration supplémentaire requise
// - Compatible avec GraalVM native compilation`;

  const tabs = [
    { id: 'server' as const, labelKey: 'javaWs.tabServer', icon: '🖥️' },
    { id: 'client' as const, labelKey: 'javaWs.tabClient', icon: '👤' },
    { id: 'config' as const, labelKey: 'javaWs.tabConfig', icon: '⚙️' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <EditableText
        contentKey="javaWs.title"
        as="h2"
        className="text-3xl font-bold text-gray-900 mb-3 text-center"
      />
      <EditableText
        contentKey="javaWs.subtitle"
        as="p"
        className="text-base text-gray-600 text-center mb-8"
      />

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-semibold text-sm transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-[#9B2B4C] text-[#9B2B4C] bg-[#9B2B4C]/5'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            <EditableText
              contentKey={tab.labelKey}
              as="span"
              className={`font-semibold text-sm ${activeTab === tab.id ? 'text-[#9B2B4C]' : 'text-gray-600'}`}
            />
          </button>
        ))}
      </div>

      {/* Code display */}
      <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden mb-6">
        <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs text-gray-400 font-mono">
            {activeTab === 'server' && 'ChatEndpoint.java'}
            {activeTab === 'client' && 'ChatClient.java'}
            {activeTab === 'config' && 'Configuration'}
          </span>
        </div>
        <div className="overflow-x-auto">
          <SyntaxHighlighter
            language="java"
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: '1.5rem',
              fontSize: '0.875rem',
              lineHeight: '1.5',
            }}
            showLineNumbers={true}
          >
            {activeTab === 'server' ? serverCode : activeTab === 'client' ? clientCode : configCode}
          </SyntaxHighlighter>
        </div>
      </div>

      {/* Key points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-5 shadow border border-gray-200">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-[#9B2B4C]">📌</span>
            <EditableText
              contentKey="javaWs.annotationsTitle"
              as="span"
              className="font-bold text-gray-900"
            />
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono text-[#9B2B4C]">@ServerEndpoint</code>
              <EditableText
                contentKey="javaWs.annotation1Desc"
                as="span"
                className="text-sm text-gray-700"
              />
            </li>
            <li className="flex items-start gap-2">
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono text-[#9B2B4C]">@OnOpen</code>
              <EditableText
                contentKey="javaWs.annotation2Desc"
                as="span"
                className="text-sm text-gray-700"
              />
            </li>
            <li className="flex items-start gap-2">
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono text-[#9B2B4C]">@OnMessage</code>
              <EditableText
                contentKey="javaWs.annotation3Desc"
                as="span"
                className="text-sm text-gray-700"
              />
            </li>
            <li className="flex items-start gap-2">
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono text-[#9B2B4C]">@OnClose</code>
              <EditableText
                contentKey="javaWs.annotation4Desc"
                as="span"
                className="text-sm text-gray-700"
              />
            </li>
            <li className="flex items-start gap-2">
              <code className="bg-gray-100 px-2 py-0.5 rounded text-xs font-mono text-[#9B2B4C]">@OnError</code>
              <EditableText
                contentKey="javaWs.annotation5Desc"
                as="span"
                className="text-sm text-gray-700"
              />
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-lg p-5 shadow border border-gray-200">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span className="text-[#00A3A8]">✨</span>
            <EditableText
              contentKey="javaWs.featuresTitle"
              as="span"
              className="font-bold text-gray-900"
            />
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#00A3A8] flex-shrink-0">→</span>
              <EditableText
                contentKey="javaWs.feature1"
                as="span"
                className="text-sm text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00A3A8] flex-shrink-0">→</span>
              <EditableText
                contentKey="javaWs.feature2"
                as="span"
                className="text-sm text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00A3A8] flex-shrink-0">→</span>
              <EditableText
                contentKey="javaWs.feature3"
                as="span"
                className="text-sm text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00A3A8] flex-shrink-0">→</span>
              <EditableText
                contentKey="javaWs.feature4"
                as="span"
                className="text-sm text-gray-700"
                multiline
              />
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00A3A8] flex-shrink-0">→</span>
              <EditableText
                contentKey="javaWs.feature5"
                as="span"
                className="text-sm text-gray-700"
                multiline
              />
            </li>
          </ul>
        </div>
      </div>

      {/* Deployment info */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200">
        <h3 className="font-bold text-gray-900 mb-3">
          🚀 <EditableText
            contentKey="javaWs.deploymentTitle"
            as="span"
            className="font-bold text-gray-900"
          />
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <EditableText
              contentKey="javaWs.serversLabel"
              as="p"
              className="font-semibold text-gray-900 mb-1"
            />
            <EditableText
              contentKey="javaWs.serversList"
              as="p"
              className="text-gray-600"
            />
          </div>
          <div>
            <EditableText
              contentKey="javaWs.urlLabel"
              as="p"
              className="font-semibold text-gray-900 mb-1"
            />
            <EditableText
              contentKey="javaWs.urlExample"
              as="p"
              className="text-gray-600 font-mono text-xs"
            />
          </div>
          <div>
            <EditableText
              contentKey="javaWs.versionLabel"
              as="p"
              className="font-semibold text-gray-900 mb-1"
            />
            <EditableText
              contentKey="javaWs.versionInfo"
              as="p"
              className="text-gray-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
