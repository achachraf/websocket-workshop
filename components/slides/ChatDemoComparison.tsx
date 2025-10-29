'use client';

import { useState, useEffect, useRef } from 'react';
import EditableText from '../EditableText';

interface Message {
  id: number;
  text: string;
  sender: string;
  timestamp: number;
}

interface NetworkActivity {
  id: number;
  type: 'request' | 'response' | 'idle-poll';
  timestamp: number;
}

export default function ChatDemoComparison() {
  const [httpMessages, setHttpMessages] = useState<Message[]>([]);
  const [wsMessages, setWsMessages] = useState<Message[]>([]);
  const [httpActivity, setHttpActivity] = useState<NetworkActivity[]>([]);
  const [wsActivity, setWsActivity] = useState<NetworkActivity[]>([]);
  const [isHttpRunning, setIsHttpRunning] = useState(false);
  const [isWsRunning, setIsWsRunning] = useState(false);
  const [httpHasRun, setHttpHasRun] = useState(false);
  const [wsHasRun, setWsHasRun] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [httpPollingIndicator, setHttpPollingIndicator] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const httpActivityRef = useRef<HTMLDivElement>(null);
  const wsActivityRef = useRef<HTMLDivElement>(null);
  const httpMessagesRef = useRef<HTMLDivElement>(null);
  const wsMessagesRef = useRef<HTMLDivElement>(null);
  const httpPollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const demoMessages = [
    { text: 'Salut! 👋', sender: 'Alice', delay: 2000 },
    { text: 'Hey! Comment vas-tu?', sender: 'Bob', delay: 4000 },
    { text: 'Très bien! Et toi?', sender: 'Alice', delay: 6000 },
    { text: 'Super! 😊', sender: 'Bob', delay: 8000 },
    { text: 'Tu as déjà utilisé Gazelle?', sender: 'Alice', delay: 10000 },
  ];

  // HTTP Demo Effect
  useEffect(() => {
    if (!isHttpRunning) return;

    // HTTP Polling simulation - polls every 800ms
    httpPollingIntervalRef.current = setInterval(() => {
      setHttpPollingIndicator(true);
      setHttpActivity((prev) => [
        ...prev,
        { id: Date.now(), type: 'idle-poll', timestamp: Date.now() },
      ]);

      setTimeout(() => setHttpPollingIndicator(false), 300);
    }, 800);

    // Add messages at specific times for HTTP
    demoMessages.forEach((msg) => {
      setTimeout(() => {
        const newMsg: Message = {
          id: Date.now(),
          text: msg.text,
          sender: msg.sender,
          timestamp: Date.now()
        };

        // HTTP: needs request/response for each message
        setHttpActivity((prev) => [
          ...prev,
          { id: Date.now(), type: 'request', timestamp: Date.now() },
        ]);
        setTimeout(() => {
          setHttpMessages((prev) => [...prev, newMsg]);
          setHttpActivity((prev) => [
            ...prev,
            { id: Date.now() + 1, type: 'response', timestamp: Date.now() },
          ]);
        }, 200);
      }, msg.delay);
    });

    // Cleanup HTTP demo
    setTimeout(() => {
      setIsHttpRunning(false);
      setHttpHasRun(true);
      if (httpPollingIntervalRef.current) {
        clearInterval(httpPollingIntervalRef.current);
      }
    }, 12000);

    return () => {
      if (httpPollingIntervalRef.current) {
        clearInterval(httpPollingIntervalRef.current);
      }
    };
  }, [isHttpRunning]);

  // WebSocket Demo Effect
  useEffect(() => {
    if (!isWsRunning) return;

    // WebSocket connection established
    setWsConnected(true);
    setWsActivity([{ id: Date.now(), type: 'request', timestamp: Date.now() }]);

    // Add messages at specific times for WebSocket
    demoMessages.forEach((msg) => {
      setTimeout(() => {
        const newMsg: Message = {
          id: Date.now(),
          text: msg.text,
          sender: msg.sender,
          timestamp: Date.now()
        };

        // WebSocket: instant push
        setWsMessages((prev) => [...prev, newMsg]);
        setWsActivity((prev) => [
          ...prev,
          { id: Date.now() + 2, type: 'request', timestamp: Date.now() },
        ]);
      }, msg.delay);
    });

    // Cleanup WebSocket demo
    setTimeout(() => {
      setIsWsRunning(false);
      setWsConnected(false);
      setWsHasRun(true);
    }, 12000);
  }, [isWsRunning]);

  // Auto scroll activity and messages
  useEffect(() => {
    if (httpActivityRef.current) {
      httpActivityRef.current.scrollTop = httpActivityRef.current.scrollHeight;
    }
    if (wsActivityRef.current) {
      wsActivityRef.current.scrollTop = wsActivityRef.current.scrollHeight;
    }
  }, [httpActivity, wsActivity]);

  useEffect(() => {
    if (httpMessagesRef.current) {
      httpMessagesRef.current.scrollTop = httpMessagesRef.current.scrollHeight;
    }
  }, [httpMessages]);

  useEffect(() => {
    if (wsMessagesRef.current) {
      wsMessagesRef.current.scrollTop = wsMessagesRef.current.scrollHeight;
    }
  }, [wsMessages]);

  const startHttpDemo = () => {
    setHttpMessages([]);
    setHttpActivity([]);
    setIsHttpRunning(true);
  };

  const startWsDemo = () => {
    setWsMessages([]);
    setWsActivity([]);
    setIsWsRunning(true);
  };

  const resetAll = () => {
    setHttpMessages([]);
    setWsMessages([]);
    setHttpActivity([]);
    setWsActivity([]);
    setHttpHasRun(false);
    setWsHasRun(false);
    setShowSummary(false);
    setIsHttpRunning(false);
    setIsWsRunning(false);
    if (httpPollingIntervalRef.current) {
      clearInterval(httpPollingIntervalRef.current);
    }
  };

  const getActivityColor = (type: string) => {
    if (type === 'idle-poll') return 'bg-gray-400';
    if (type === 'request') return 'bg-orange-500';
    return 'bg-blue-500';
  };

  const getActivityLabel = (type: string) => {
    if (type === 'idle-poll') return 'Poll (rien de nouveau)';
    if (type === 'request') return 'Requête';
    return 'Réponse';
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="mb-8 text-center">
        <EditableText
          contentKey="chatDemo.title"
          as="h3"
          className="text-3xl font-bold text-gray-900 mb-3"
        />
        <EditableText
          contentKey="chatDemo.subtitle"
          as="p"
          className="text-lg text-gray-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* HTTP Polling */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl shadow-2xl overflow-hidden border-4 border-orange-200">
          <div className="bg-gradient-to-r from-orange-600 to-red-600 p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xl font-bold flex items-center gap-2">
                <span className="text-2xl">🔄</span>
                <EditableText
                  contentKey="chatDemo.httpTitle"
                  as="span"
                  className="text-xl font-bold text-white"
                />
              </h4>
              {httpPollingIndicator && (
                <div className="bg-white text-orange-600 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                  <EditableText
                    contentKey="chatDemo.pollingIndicator"
                    as="span"
                    className="text-orange-600 text-xs font-bold"
                  />
                </div>
              )}
            </div>
            <EditableText
              contentKey="chatDemo.httpDesc"
              as="p"
              className="text-sm text-orange-100"
            />
          </div>

          <div className="p-4">
            {/* Chat messages */}
            <div ref={httpMessagesRef} className="bg-white rounded-xl p-4 mb-4 h-48 overflow-y-auto shadow-inner">
              {httpMessages.length === 0 ? (
                <EditableText
                  contentKey="chatDemo.waitingMessages"
                  as="p"
                  className="text-gray-400 text-center text-sm"
                />
              ) : (
                httpMessages.map((msg) => (
                  <div key={msg.id} className="mb-3 animate-bounce-in">
                    <div className="bg-orange-100 rounded-lg p-3 shadow">
                      <p className="font-semibold text-orange-900 text-sm">{msg.sender}</p>
                      <p className="text-gray-800">{msg.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Network activity */}
            <div className="bg-white rounded-xl p-4 shadow-inner">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                <EditableText
                  contentKey="chatDemo.networkActivity"
                  as="span"
                  className="text-xs font-bold text-gray-700"
                />
              </p>
              <div ref={httpActivityRef} className="h-32 overflow-y-auto space-y-1">
                {httpActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className={`text-xs p-2 rounded ${getActivityColor(activity.type)} bg-opacity-20 border-l-2 ${
                      activity.type === 'idle-poll'
                        ? 'border-gray-500'
                        : activity.type === 'request'
                        ? 'border-orange-500'
                        : 'border-blue-500'
                    } animate-slide-in-right`}
                  >
                    <span className="font-semibold">{getActivityLabel(activity.type)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-4 bg-red-100 rounded-lg p-3 text-center border-2 border-red-300">
              <p className="text-sm font-semibold text-red-900">
                <EditableText
                  contentKey="chatDemo.httpStatsLabel"
                  as="span"
                  className="text-sm font-semibold text-red-900"
                />: <span className="text-3xl font-black">{httpActivity.length}</span>
              </p>
              <p className="text-xs text-red-700 mt-1">
                <EditableText
                  contentKey="chatDemo.httpWasteLabel"
                  as="span"
                  className="text-xs text-red-700"
                /> {httpActivity.filter((a) => a.type === 'idle-poll').length} <EditableText
                  contentKey="chatDemo.uselessRequests"
                  as="span"
                  className="text-xs text-red-700"
                />
              </p>
            </div>
          </div>
        </div>

        {/* WebSocket */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-2xl overflow-hidden border-4 border-green-200">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xl font-bold flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <EditableText
                  contentKey="chatDemo.wsTitle"
                  as="span"
                  className="text-xl font-bold text-white"
                />
              </h4>
              {wsConnected && (
                <div className="bg-white text-green-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 animate-glow-pulse">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <EditableText
                    contentKey="chatDemo.wsConnected"
                    as="span"
                    className="text-green-600 text-xs font-bold"
                  />
                </div>
              )}
            </div>
            <EditableText
              contentKey="chatDemo.wsDesc"
              as="p"
              className="text-sm text-green-100"
            />
          </div>

          <div className="p-4">
            {/* Chat messages */}
            <div ref={wsMessagesRef} className="bg-white rounded-xl p-4 mb-4 h-48 overflow-y-auto shadow-inner">
              {wsMessages.length === 0 ? (
                <p className="text-gray-400 text-center text-sm">En attente de messages...</p>
              ) : (
                wsMessages.map((msg) => (
                  <div key={msg.id} className="mb-3 animate-bounce-in">
                    <div className="bg-green-100 rounded-lg p-3 shadow">
                      <p className="font-semibold text-green-900 text-sm">{msg.sender}</p>
                      <p className="text-gray-800">{msg.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Network activity */}
            <div className="bg-white rounded-xl p-4 shadow-inner">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Activité Réseau
              </p>
              <div ref={wsActivityRef} className="h-32 overflow-y-auto space-y-1">
                {wsActivity.length === 0 ? (
                  <p className="text-gray-400 text-xs text-center">Aucune activité</p>
                ) : (
                  wsActivity.map((activity, index) => (
                    <div
                      key={activity.id}
                      className={`text-xs p-2 rounded bg-green-500 bg-opacity-20 border-l-2 border-green-500 animate-slide-in-right`}
                    >
                      <span className="font-semibold">
                        {index === 0 ? 'Handshake initial' : 'Message push'}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-4 bg-green-100 rounded-lg p-3 text-center border-2 border-green-300">
              <p className="text-sm font-semibold text-green-900">
                <EditableText
                  contentKey="chatDemo.wsStatsLabel"
                  as="span"
                  className="text-sm font-semibold text-green-900"
                />: <span className="text-3xl font-black">{wsActivity.length}</span>
              </p>
              <EditableText
                contentKey="chatDemo.wsEfficiency"
                as="p"
                className="text-xs text-green-700 mt-1"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        <button
          onClick={startHttpDemo}
          disabled={isHttpRunning}
          className="bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition"
        >
          {isHttpRunning ? '⏳ Démo en cours...' : '▶️ Démo HTTP Polling'}
        </button>

        <button
          onClick={startWsDemo}
          disabled={isWsRunning}
          className="bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition"
        >
          {isWsRunning ? '⏳ Démo en cours...' : '▶️ Démo WebSocket'}
        </button>

        {httpHasRun && wsHasRun && !showSummary && (
          <button
            onClick={() => setShowSummary(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition animate-bounce"
          >
            📊 Voir le Résumé
          </button>
        )}

        {(httpHasRun || wsHasRun) && (
          <button
            onClick={resetAll}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition"
          >
            🔄 Réinitialiser
          </button>
        )}
      </div>

      {/* Comparison summary - only shown after clicking "Voir le Résumé" */}
      {showSummary && (
        <div className="bg-gradient-to-r from-purple-100 via-blue-100 to-green-100 rounded-2xl p-8 shadow-xl border-2 border-purple-200 animate-fade-in">
          <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center flex items-center justify-center gap-3">
            <span className="text-3xl">📊</span>
            <EditableText
              contentKey="chatDemo.summaryTitle"
              as="span"
              className="text-2xl font-bold text-gray-900"
            />
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center transform hover:scale-105 transition">
              <div className="text-5xl font-black text-orange-600 mb-2">
                {httpActivity.length > 0 ? `${Math.round((httpActivity.length / Math.max(wsActivity.length, 1)) * 10) / 10}x` : '-'}
              </div>
              <EditableText
                contentKey="chatDemo.stat1Title"
                as="p"
                className="text-sm text-gray-700 font-semibold"
              />
              <EditableText
                contentKey="chatDemo.stat1Desc"
                as="p"
                className="text-xs text-gray-500 mt-1"
              />
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center transform hover:scale-105 transition">
              <div className="text-5xl font-black text-red-600 mb-2">
                {httpActivity.length > 0 ? `${Math.round((httpActivity.filter((a) => a.type === 'idle-poll').length / httpActivity.length) * 100)}%` : '-'}
              </div>
              <EditableText
                contentKey="chatDemo.stat2Title"
                as="p"
                className="text-sm text-gray-700 font-semibold"
              />
              <EditableText
                contentKey="chatDemo.stat2Desc"
                as="p"
                className="text-xs text-gray-500 mt-1"
              />
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center transform hover:scale-105 transition">
              <div className="text-5xl font-black text-green-600 mb-2">100%</div>
              <EditableText
                contentKey="chatDemo.stat3Title"
                as="p"
                className="text-sm text-gray-700 font-semibold"
              />
              <EditableText
                contentKey="chatDemo.stat3Desc"
                as="p"
                className="text-xs text-gray-500 mt-1"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
