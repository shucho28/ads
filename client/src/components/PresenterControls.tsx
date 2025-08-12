import { Play, SkipForward, Square, RotateCcw } from 'lucide-react';

interface PresenterControlsProps {
  currentPhase: string;
  onStartPhase: (phase: string) => void;
  onAdvanceStep: (step: any) => void;
  onEndPoll: () => void;
  onResetSession: () => void;
  hasActivePoll: boolean;
}

export const PresenterControls = ({
  currentPhase,
  onStartPhase,
  onAdvanceStep,
  onEndPoll,
  onResetSession,
  hasActivePoll
}: PresenterControlsProps) => {
  const getNextAction = () => {
    switch (currentPhase) {
      case 'waiting':
        return (
          <button
            onClick={() => onStartPhase('phase1')}
            className="btn-primary flex items-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>Start Phase 1: Video</span>
          </button>
        );
      case 'phase1':
        return (
          <button
            onClick={() => onStartPhase('phase2')}
            className="btn-primary flex items-center space-x-2"
          >
            <SkipForward className="w-5 h-5" />
            <span>Start Phase 2: Core Mechanics</span>
          </button>
        );
      case 'phase2':
        return (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: 'cmp',
                step: '2.1',
                title: 'Consent Management',
                description: 'CMP: Get user permission for data use'
              })}
              className="btn-secondary text-sm"
            >
              2.1: CMP
            </button>
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: 'ssp',
                step: '2.2',
                title: 'SSP & Ad Exchange',
                description: 'The sell side of advertising'
              })}
              className="btn-secondary text-sm"
            >
              2.2: SSP
            </button>
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: 'dsp',
                step: '2.3',
                title: 'DSP',
                description: 'The buy side of advertising'
              })}
              className="btn-secondary text-sm"
            >
              2.3: DSP
            </button>
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: 'auction',
                step: '2.4',
                title: 'RTB Auction',
                description: 'Real-time bidding and transaction types'
              })}
              className="btn-secondary text-sm"
            >
              2.4: Auction
            </button>
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: 'ad-delivery',
                step: '2.5',
                title: 'Ad Delivery',
                description: 'SSAI vs CSAI and CDN'
              })}
              className="btn-secondary text-sm"
            >
              2.5: Delivery
            </button>
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: 'ad-plays',
                step: '2.6',
                title: 'Ad Plays',
                description: 'Fill rate and metrics'
              })}
              className="btn-secondary text-sm"
            >
              2.6: Fill Rate
            </button>
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: 'verification',
                step: '2.7',
                title: 'Verification',
                description: 'Third-party verification and measurement'
              })}
              className="btn-secondary text-sm"
            >
              2.7: Verification
            </button>
            <button
              onClick={() => onAdvanceStep({ 
                nodeId: null,
                step: '2.8',
                title: 'Regional Nuances',
                description: 'Regional challenges and differences'
              })}
              className="btn-secondary text-sm"
            >
              2.8: Regional
            </button>
            <button
              onClick={() => onStartPhase('phase3')}
              className="btn-primary flex items-center space-x-2 ml-4"
            >
              <SkipForward className="w-4 h-4" />
              <span>Phase 3</span>
            </button>
          </div>
        );
      case 'phase3':
        return (
          <button
            onClick={() => onResetSession()}
            className="btn-secondary flex items-center space-x-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reset Session</span>
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-800 border-t border-gray-700 p-4">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center space-x-4">
          {getNextAction()}
          
          {hasActivePoll && (
            <button
              onClick={onEndPoll}
              className="btn-secondary flex items-center space-x-2"
            >
              <Square className="w-4 h-4" />
              <span>End Poll</span>
            </button>
          )}
        </div>
        
        <div className="flex space-x-3">
          {currentPhase === 'phase2' && (
            <div className="text-sm text-gray-400">
              Use step buttons to advance through Phase 2 content
            </div>
          )}
          
          <button
            onClick={() => onResetSession()}
            className="btn-secondary flex items-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};