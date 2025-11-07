export interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: number;
}

export interface AnimatedPacket {
  id: string;
  type: 'request' | 'response';
  status: 'pending' | 'in-transit' | 'completed';
  protocol: 'http' | 'websocket';
}

export type SlideType =
  | 'intro'
  | 'motivation'
  | 'http-basics'
  | 'http-flow-demo'
  | 'websocket-basics'
  | 'websocket-flow-demo'
  | 'comparison'
  | 'polling-explanation'
  | 'chat-demo-http'
  | 'chat-demo-websocket'
  | 'websocket-technical'
  | 'websocket-secure'
  | 'websocket-advanced'
  | 'websocket-auth'
  | 'websocket-pingpong'
  | 'websocket-tls'
  | 'use-cases'
  | 'when-to-use'
  | 'java-implementation'
  | 'conclusion';

export interface Slide {
  id: SlideType;
  title: string;
  subtitle?: string;
}
