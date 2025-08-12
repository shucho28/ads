import { useState } from 'react';
import { CheckCircle, Users, Target } from 'lucide-react';

interface PollInterfaceProps {
  poll: any;
  onSubmitResponse: (response: any) => void;
  userId: string;
}

export const PollInterface = ({ poll, onSubmitResponse }: PollInterfaceProps) => {
  const [selectedResponse, setSelectedResponse] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedResponse && !hasSubmitted) {
      onSubmitResponse(selectedResponse);
      setHasSubmitted(true);
    }
  };

  const renderConceptClarifier = () => (
    <div className="space-y-4">
      <div className="space-y-3">
        {poll.options.map((option: string) => (
          <button
            key={option}
            onClick={() => setSelectedResponse(option)}
            disabled={hasSubmitted}
            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
              selectedResponse === option
                ? 'border-primary-500 bg-primary-900'
                : hasSubmitted
                ? 'border-gray-600 bg-gray-700 opacity-50'
                : 'border-gray-600 bg-gray-700 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-white font-medium">{option}</span>
              {selectedResponse === option && (
                <CheckCircle className="w-5 h-5 text-primary-400" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStrategyBoard = () => {
    const buckets = poll.buckets || [];
    
    return (
      <div className="space-y-4">
        <p className="text-gray-300 text-sm">
          Tap the bucket that best represents your answer:
        </p>
        <div className="grid grid-cols-1 gap-3">
          {buckets.map((bucket: string) => (
            <button
              key={bucket}
              onClick={() => setSelectedResponse(bucket)}
              disabled={hasSubmitted}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedResponse === bucket
                  ? 'border-primary-500 bg-primary-900'
                  : hasSubmitted
                  ? 'border-gray-600 bg-gray-700 opacity-50'
                  : 'border-gray-600 bg-gray-700 hover:border-gray-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">{bucket}</span>
                {selectedResponse === bucket && (
                  <Target className="w-5 h-5 text-primary-400" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderMatchingGame = () => {
    const columnA = poll.columnA || [];
    const columnB = poll.columnB || [];
    
    return (
      <div className="space-y-4">
        <p className="text-gray-300 text-sm">
          Match items from Column A to Column B:
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold text-primary-400">Column A</h4>
            {columnA.map((item: string) => (
              <div key={item} className="p-2 bg-gray-700 rounded text-sm">
                {item}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-primary-400">Column B</h4>
            {columnB.map((item: string) => (
              <button
                key={item}
                onClick={() => setSelectedResponse(item)}
                disabled={hasSubmitted}
                className={`w-full p-2 rounded text-sm text-left transition-all ${
                  selectedResponse === item
                    ? 'bg-primary-600'
                    : hasSubmitted
                    ? 'bg-gray-700 opacity-50'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderPollContent = () => {
    switch (poll.type) {
      case 'concept-clarifier':
        return renderConceptClarifier();
      case 'strategy-board':
        return renderStrategyBoard();
      case 'matching-game':
        return renderMatchingGame();
      default:
        return renderConceptClarifier();
    }
  };

  if (!poll.isActive) {
    return (
      <div className="p-4 bg-gray-700 rounded-lg border border-gray-600">
        <div className="text-center">
          <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
          <p className="text-green-300 font-medium">Poll Complete</p>
          <p className="text-gray-400 text-sm">Thank you for participating!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-700 rounded-lg p-4 border border-gray-600">
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Users className="w-5 h-5 text-primary-400" />
          <h3 className="font-semibold text-white">Interactive Poll</h3>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">
          {poll.question}
        </p>
      </div>

      {renderPollContent()}

      {!hasSubmitted && selectedResponse && (
        <div className="mt-4 pt-3 border-t border-gray-600">
          <button
            onClick={handleSubmit}
            className="w-full btn-primary"
          >
            Submit Response
          </button>
        </div>
      )}

      {hasSubmitted && (
        <div className="mt-4 pt-3 border-t border-gray-600">
          <div className="flex items-center justify-center space-x-2 text-green-400">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm">Response submitted!</span>
          </div>
        </div>
      )}

      <div className="mt-3 text-center">
        <p className="text-xs text-gray-400">
          {poll.responses?.length || 0} responses so far
        </p>
      </div>
    </div>
  );
};