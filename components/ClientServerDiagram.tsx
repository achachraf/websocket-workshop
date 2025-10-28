'use client';

interface ClientServerDiagramProps {
  children?: React.ReactNode;
}

export default function ClientServerDiagram({ children }: ClientServerDiagramProps) {
  return (
    <div className="relative w-full h-96 flex flex-col justify-between items-center py-8">
      {/* Client */}
      <div className="flex flex-col items-center z-10">
        <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
        <p className="mt-3 text-lg font-bold text-gray-800">Client</p>
      </div>

      {/* Connection Line */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-64 bg-gradient-to-b from-gray-300 via-gray-200 to-gray-300 rounded-full" />

      {/* Animation Area */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {children}
      </div>

      {/* Server */}
      <div className="flex flex-col items-center z-10">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
            />
          </svg>
        </div>
        <p className="mt-3 text-lg font-bold text-gray-800">Serveur</p>
      </div>
    </div>
  );
}
