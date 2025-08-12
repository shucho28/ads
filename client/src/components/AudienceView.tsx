import { useEffect, useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import { DefinitionPopup } from './DefinitionPopup';
import { PollInterface } from './PollInterface';
import { Smartphone, Wifi, WifiOff, Users } from 'lucide-react';

export const AudienceView = () => {
  const { 
    sessionState, 
    isConnected, 
    joinAsAudience, 
    submitPollResponse 
  } = useSocket();
  
  const [userId] = useState(() => `user_${Math.random().toString(36).substr(2, 9)}`);
  const [currentDefinition, setCurrentDefinition] = useState<string | null>(null);

  useEffect(() => {
    joinAsAudience();
  }, [joinAsAudience]);

  const activePoll = Object.values(sessionState.polls).find(poll => poll.isActive);

  const handlePollResponse = (response: any) => {
    if (activePoll) {
      submitPollResponse(activePoll.id, response, userId);
    }
  };

  const definitions: Record<string, string> = {
    'CMP': 'Consent Management Platform - Gets user permission for data use. Like a bouncer checking ID for privacy laws.',
    'SSP': 'Supply-Side Platform - The publisher\'s agent to sell ad space.',
    'Ad Exchange': 'Digital marketplace where ads are bought and sold.',
    'DSP': 'Demand-Side Platform - The advertiser\'s agent to buy ad space.',
    'RTB': 'Real-Time Bidding - The ultra-fast auction mechanism.',
    'SSAI': 'Server-Side Ad Insertion - Ad is stitched into content before reaching your device.',
    'CSAI': 'Client-Side Ad Insertion - Your device fetches the ad and content separately.',
    'CDN': 'Content Delivery Network - Global network of servers that delivers video files quickly.',
    'Fill Rate': 'Percentage of ad opportunities that were successfully filled with an ad.',
    'Open Auction': 'A public auction where anyone can bid (like eBay).',
    'Private Marketplace': 'Invite-only auction for select buyers (like a VIP art auction).',
    'Preferred Deal': 'First-look offer at fixed price before auction (like gallery offering to top client first).',
    'Programmatic Guaranteed': 'Direct sale with guaranteed volume, automated (like season ticket subscription).'
  };

  const renderPhaseContent = () => {
    switch (sessionState.currentPhase) {
      case 'phase1':
        return (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-white">
              📺 Phase 1: The Evolution
            </h2>
            <p className="text-gray-300">
              Watch the presentation screen to learn about digital advertising history
            </p>
            <div className="p-4 bg-blue-900 rounded-lg">
              <p className="text-blue-200 text-sm">
                No interaction needed - just watch and learn!
              </p>
            </div>
          </div>
        );
      
      case 'phase2':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">
                🔄 Phase 2: How Ads Work
              </h2>
              <p className="text-gray-300">
                Follow along on the presentation screen and participate in polls
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              {Object.entries(definitions).map(([term]) => (
                <button
                  key={term}
                  onClick={() => setCurrentDefinition(term)}
                  className="flex items-center justify-between p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <span className="text-white font-medium">{term}</span>
                  <span className="text-lg">❓</span>
                </button>
              ))}
            </div>
            
            {activePoll && (
              <PollInterface 
                poll={activePoll}
                onSubmitResponse={handlePollResponse}
                userId={userId}
              />
            )}
          </div>
        );
      
      case 'phase3':
        return (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-bold text-white">
              🎉 Session Complete!
            </h2>
            <p className="text-gray-300 text-lg">
              Thank you for participating in this interactive learning session
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-green-900 rounded-lg">
                <h3 className="text-green-200 font-semibold mb-2">What you learned:</h3>
                <ul className="text-green-100 text-sm text-left space-y-1">
                  <li>• How CTV advertising works end-to-end</li>
                  <li>• Key players in the advertising ecosystem</li>
                  <li>• The importance of privacy and consent</li>
                  <li>• Real-time bidding mechanics</li>
                </ul>
              </div>
              <p className="text-gray-400">
                Questions? The presenter will now open the floor for discussion.
              </p>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Welcome! 👋
            </h2>
            <p className="text-gray-300">
              You're connected and ready to participate. 
              The session will begin shortly.
            </p>
            <div className="p-4 bg-gray-700 rounded-lg">
              <p className="text-gray-300 text-sm">
                💡 <strong>Tip:</strong> All participation is anonymous. 
                Feel free to engage without worry!
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Mobile Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Smartphone className="w-5 h-5 text-primary-400" />
            <h1 className="text-lg font-bold text-white">CTV Learning</h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">{sessionState.participants}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              {isConnected ? (
                <Wifi className="w-4 h-4 text-green-400" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-400" />
              )}
              <span className={`text-xs ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                {isConnected ? 'Connected' : 'Offline'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4">
        <div className="max-w-lg mx-auto">
          {renderPhaseContent()}
        </div>
      </div>

      {/* Status Footer */}
      <div className="bg-gray-800 border-t border-gray-700 p-3">
        <div className="text-center">
          <p className="text-xs text-gray-400">
            Phase: {sessionState.currentPhase} | 
            {activePoll ? ' Poll Active' : ' Following Presentation'}
          </p>
        </div>
      </div>

      {/* Definition Popup */}
      {currentDefinition && (
        <DefinitionPopup
          term={currentDefinition}
          definition={definitions[currentDefinition as keyof typeof definitions]}
          onClose={() => setCurrentDefinition(null)}
        />
      )}
    </div>
  );
};