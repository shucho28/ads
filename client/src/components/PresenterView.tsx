import { useEffect, useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import { FlowchartDisplay } from './FlowchartDisplay';
import { Phase1Video } from './phases/Phase1Video';
import { Phase2Content } from './phases/Phase2Content';
import { Phase3Wrapup } from './phases/Phase3Wrapup';
import { PresenterControls } from './PresenterControls';
import { Users, Wifi, WifiOff } from 'lucide-react';

export const PresenterView = () => {
  const { 
    sessionState, 
    isConnected, 
    joinAsPresenter, 
    startPhase, 
    advanceStep,
    startPoll,
    endPoll,
    resetSession 
  } = useSocket();
  
  const [currentPollId, setCurrentPollId] = useState<string | null>(null);

  useEffect(() => {
    joinAsPresenter();
  }, [joinAsPresenter]);

  const handleStartPoll = (pollData: any) => {
    startPoll(pollData);
    const pollId = Object.keys(sessionState.polls).find(id => 
      sessionState.polls[id].isActive
    );
    if (pollId) setCurrentPollId(pollId);
  };

  const handleEndPoll = () => {
    if (currentPollId) {
      endPoll(currentPollId);
      setCurrentPollId(null);
    }
  };

  const renderCurrentPhase = () => {
    switch (sessionState.currentPhase) {
      case 'phase1':
        return (
          <Phase1Video 
            onAdvanceStep={advanceStep}
            currentStep={sessionState.currentStep}
          />
        );
      case 'phase2':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            <FlowchartDisplay 
              nodes={sessionState.flowchartNodes}
              currentStep={sessionState.currentStep}
            />
            <Phase2Content 
              currentStep={sessionState.currentStep}
              onStartPoll={handleStartPoll}
              polls={sessionState.polls}
              currentPollId={currentPollId}
            />
          </div>
        );
      case 'phase3':
        return <Phase3Wrapup />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-white mb-4">
                Ready to Begin
              </h2>
              <p className="text-gray-300 text-lg">
                Start Phase 1 when your audience is ready
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Status Bar */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-white">
              CTV Advertising Presentation
            </h1>
            <div className="flex items-center space-x-2">
              {isConnected ? (
                <Wifi className="w-5 h-5 text-green-400" />
              ) : (
                <WifiOff className="w-5 h-5 text-red-400" />
              )}
              <span className={`text-sm ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary-400" />
              <span className="text-white font-medium">
                {sessionState.participants} participants
              </span>
            </div>
            <div className="text-sm text-gray-300">
              Phase: {sessionState.currentPhase}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {renderCurrentPhase()}
      </div>

      {/* Presenter Controls */}
      <PresenterControls 
        currentPhase={sessionState.currentPhase}
        onStartPhase={startPhase}
        onAdvanceStep={advanceStep}
        onEndPoll={handleEndPoll}
        onResetSession={resetSession}
        hasActivePoll={currentPollId !== null}
      />
    </div>
  );
};