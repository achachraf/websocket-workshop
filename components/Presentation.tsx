'use client';

import { usePresentation } from '@/hooks/usePresentation';
import PresentationNavigation from './PresentationNavigation';
import Footer from './Footer';
import IntroSlide from './slides/IntroSlide';
import MotivationSlide from './slides/MotivationSlide';
import HttpBasicsSlide from './slides/HttpBasicsSlide';
import HttpFlowDemo from './slides/HttpFlowDemo';
import WebSocketBasicsSlide from './slides/WebSocketBasicsSlide';
import WebSocketFlowDemo from './slides/WebSocketFlowDemo';
import ComparisonTableSlide from './slides/ComparisonTableSlide';
import PollingExplanationSlide from './slides/PollingExplanationSlide';
import ChatDemoComparison from './slides/ChatDemoComparison';
import WebSocketTechnicalSlide from './slides/WebSocketTechnicalSlide';
import WebSocketAuthSlide from './slides/WebSocketAuthSlide';
import WebSocketTLSSlide from './slides/WebSocketTLSSlide';
import WebSocketSecureSlide from './slides/WebSocketSecureSlide';
import WebSocketAdvancedSlide from './slides/WebSocketAdvancedSlide';
import PingPongSlide from './slides/PingPongSlide';
import UseCasesSlide from './slides/UseCasesSlide';
import WhenToUseSlide from './slides/WhenToUseSlide';
import JavaWebSocketSlide from './slides/JavaWebSocketSlide';
import ConclusionSlide from './slides/ConclusionSlide';

export default function Presentation() {
  const {
    currentSlide,
    currentSlideType,
    totalSlides,
    nextSlide,
    prevSlide,
    isFirstSlide,
    isLastSlide,
  } = usePresentation();

  const renderSlide = () => {
    switch (currentSlideType) {
      case 'intro':
        return <IntroSlide />;
      case 'motivation':
        return <MotivationSlide />;
      case 'http-basics':
        return <HttpBasicsSlide />;
      case 'http-flow-demo':
        return <HttpFlowDemo />;
      case 'websocket-basics':
        return <WebSocketBasicsSlide />;
      case 'websocket-flow-demo':
        return <WebSocketFlowDemo />;
      case 'comparison':
        return <ComparisonTableSlide />;
      case 'polling-explanation':
        return <PollingExplanationSlide />;
      case 'chat-demo-http':
      case 'chat-demo-websocket':
        return <ChatDemoComparison />;
      case 'websocket-technical':
        return <WebSocketTechnicalSlide />;
      case 'websocket-secure':
        return <WebSocketSecureSlide />;
      case 'websocket-advanced':
        return <WebSocketAdvancedSlide />;
      case 'websocket-auth':
        return <WebSocketAuthSlide />;
      case 'websocket-pingpong':
        return <PingPongSlide />;
      case 'websocket-tls':
        return <WebSocketTLSSlide />;
      case 'use-cases':
        return <UseCasesSlide />;
      case 'when-to-use':
        return <WhenToUseSlide />;
      case 'java-implementation':
        return <JavaWebSocketSlide />;
      case 'conclusion':
        return <ConclusionSlide />;
      default:
        return <IntroSlide />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="container mx-auto px-8 py-16 flex-1 flex items-center justify-center">
        <div className="w-full">
          {renderSlide()}
        </div>
      </div>

      <PresentationNavigation
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onNext={nextSlide}
        onPrev={prevSlide}
        isFirstSlide={isFirstSlide}
        isLastSlide={isLastSlide}
      />
      
      <Footer />
    </div>
  );
}
