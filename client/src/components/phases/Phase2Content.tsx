import { useState } from 'react';
import { ChevronRight, Users, BarChart3 } from 'lucide-react';
import { StepContent } from '../../types';

interface Phase2ContentProps {
  currentStep: any;
  onStartPoll: (pollData: any) => void;
  polls: Record<string, any>;
  currentPollId: string | null;
}

const stepContent: Record<string, StepContent> = {
  '2.1': {
    title: 'Consent Management Platform (CMP)',
    definition: 'CMP: Consent Management Platform. Mission: Get user permission for data use. Analogy: A bouncer checking ID for privacy laws.',
    keyPlayers: ['OneTrust', 'Usercentrics'],
    pollData: {
      type: 'concept-clarifier',
      question: 'A CMP is mainly important for protecting user privacy. True or False?',
      options: ['True', 'False'],
      correctAnswer: 'True'
    }
  },
  '2.2': {
    title: 'The Sell Side (SSP & Ad Exchange)',
    definition: 'SSP (Supply-Side Platform): The publisher\'s agent to sell ad space. Ad Exchange: The digital marketplace.',
    keyPlayers: ['Magnite', 'PubMatic', 'Xandr', 'Google Ad Manager', 'OpenX'],
    note: 'Industry Note: Today, the lines are blurred. Major platforms like Google Ad Manager often operate their own large ad exchanges as part of a single, integrated platform.',
    pollData: {
      type: 'concept-clarifier',
      question: 'The SSP and Ad Exchange work together on behalf of the...',
      options: ['A) Publisher (the CTV app)', 'B) Advertiser (the brand)'],
      correctAnswer: 'A) Publisher (the CTV app)'
    }
  },
  '2.3': {
    title: 'The Buy Side (DSP)',
    definition: 'DSP (Demand-Side Platform): The advertiser\'s agent to buy ad space.',
    keyPlayers: ['DV360 (Google)', 'The Trade Desk', 'Amazon DSP'],
    dv360Note: 'DV360 is Google\'s primary DSP, helping brands buy ads programmatically.',
    pollData: {
      type: 'strategy-board',
      question: 'An advertiser using a DSP wants to find users watching action movies. What\'s ONE key piece of data they would use for targeting?',
      buckets: ['User Demographics', 'Content Genre', 'Location Data']
    }
  },
  '2.4': {
    title: 'The Auction (RTB & Transaction Types)',
    definition: 'RTB (Real-Time Bidding): The mechanism for the ultra-fast auction.',
    transactionTypes: {
      'Open Auction': 'A public auction. Anyone can bid. (Analogy: eBay)',
      'Private Marketplace (PMP)': 'An invite-only auction for select buyers. (Analogy: A VIP art auction)',
      'Preferred Deal': 'A first-look offer at a fixed price before the auction. (Analogy: A gallery offering a piece to a top client first)',
      'Programmatic Guaranteed': 'A direct sale with guaranteed volume, automated. (Analogy: A season ticket subscription)'
    },
    pollData: {
      type: 'concept-clarifier',
      question: 'A CTV publisher wants to give a few premium advertisers exclusive access to their new show\'s ad inventory. Which deal type should they set up?',
      options: ['A) Open Auction', 'B) Private Marketplace (PMP)'],
      correctAnswer: 'B) Private Marketplace (PMP)'
    }
  },
  '2.5': {
    title: 'Ad Delivery (SSAI vs. CSAI & CDN)',
    definition: 'CSAI (Client-Side): Your device fetches the ad and content separately. SSAI (Server-Side): The ad is \'stitched\' into the content before it reaches your device.',
    keyPlayers: ['Akamai', 'Amazon CloudFront (AWS)', 'Cloudflare'],
    cdnNote: 'CDN (Content Delivery Network): A global network of servers that delivers the video files quickly.',
    pollData: {
      type: 'concept-clarifier',
      question: 'For the smoothest, most TV-like viewing experience, which method is generally preferred?',
      options: ['A) SSAI (Server-Side)', 'B) CSAI (Client-Side)'],
      correctAnswer: 'A) SSAI (Server-Side)'
    }
  },
  '2.6': {
    title: 'Ad Plays & Fill Rate',
    definition: 'Fill Rate: A key publisher metric. The percentage of ad opportunities that were successfully filled with an ad.',
    pollData: {
      type: 'concept-clarifier',
      question: 'If a CTV app has 1000 ad opportunities but only shows 800 ads, its Fill Rate is 80%. True or False?',
      options: ['True', 'False'],
      correctAnswer: 'True'
    }
  },
  '2.7': {
    title: 'Verification & Measurement (Third Parties)',
    definition: 'Third-Party Verification: Independent \'referees\' who check if the ad was shown correctly and to the right audience.',
    pollData: {
      type: 'matching-game',
      question: 'Match the third-party service to its job:',
      columnA: ['Brand Safety/Fraud', 'Audience Measurement', 'Identity Resolution'],
      columnB: ['IAS / Moat', 'Nielsen', 'LiveRamp']
    }
  },
  '2.8': {
    title: 'Regional Nuances',
    definition: 'Different regions face unique challenges in CTV advertising implementation and market dynamics.',
    pollData: {
      type: 'strategy-board',
      question: 'What\'s the #1 unique challenge you face with CTV publishers in your specific region?',
      buckets: ['Technical Hurdles', 'Market Dynamics', 'Regulatory Concerns']
    }
  }
};

export const Phase2Content = ({ onStartPoll, polls, currentPollId }: Phase2ContentProps) => {
  const [selectedStep, setSelectedStep] = useState('2.1');
  
  const currentContent = stepContent[selectedStep as keyof typeof stepContent];
  const activePoll = currentPollId ? polls[currentPollId] : null;

  const handleStartPoll = () => {
    if (currentContent?.pollData) {
      onStartPoll(currentContent.pollData);
    }
  };

  const renderPollResults = () => {
    if (!activePoll || !activePoll.responses.length) return null;

    const responseCounts: Record<string, number> = {};
    activePoll.responses.forEach((response: string) => {
      responseCounts[response] = (responseCounts[response] || 0) + 1;
    });

    return (
      <div className="mt-4 p-4 bg-gray-700 rounded-lg">
        <h4 className="font-semibold text-white mb-3 flex items-center">
          <BarChart3 className="w-4 h-4 mr-2" />
          Live Results ({activePoll.responses.length} responses)
        </h4>
        <div className="space-y-2">
          {Object.entries(responseCounts).map(([option, count]) => (
            <div key={option} className="flex items-center justify-between">
              <span className="text-gray-300">{option}</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(count / activePoll.responses.length) * 100}%` }}
                  />
                </div>
                <span className="text-white font-medium w-8">{count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 h-full overflow-y-auto">
      <h3 className="text-2xl font-bold text-white mb-6">
        Phase 2: Core Mechanics
      </h3>
      
      {/* Step Navigation */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.keys(stepContent).map((step) => (
          <button
            key={step}
            onClick={() => setSelectedStep(step)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedStep === step
                ? 'bg-primary-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Step {step}
          </button>
        ))}
      </div>

      {currentContent && (
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-white mb-3">
              {currentContent.title}
            </h4>
            <p className="text-gray-300 leading-relaxed">
              {currentContent.definition}
            </p>
            
            {currentContent.keyPlayers && (
              <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                <h5 className="font-medium text-primary-400 mb-2">Key Players:</h5>
                <div className="flex flex-wrap gap-2">
                  {currentContent.keyPlayers.map((player) => (
                    <span key={player} className="px-2 py-1 bg-primary-900 text-primary-200 rounded text-sm">
                      {player}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {currentContent.note && (
              <div className="mt-4 p-3 bg-yellow-900 border border-yellow-600 rounded-lg">
                <p className="text-yellow-200 text-sm">{currentContent.note}</p>
              </div>
            )}
            
            {currentContent.dv360Note && (
              <div className="mt-4 p-3 bg-blue-900 border border-blue-600 rounded-lg">
                <p className="text-blue-200 text-sm">{currentContent.dv360Note}</p>
              </div>
            )}
            
            {currentContent.transactionTypes && (
              <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                <h5 className="font-medium text-primary-400 mb-3">Transaction Types:</h5>
                <div className="space-y-2">
                  {Object.entries(currentContent.transactionTypes).map(([type, description]) => (
                    <div key={type} className="p-2 bg-gray-600 rounded">
                      <span className="font-medium text-white">{type}:</span>
                      <span className="text-gray-300 ml-2">{description}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {currentContent.cdnNote && (
              <div className="mt-4 p-3 bg-purple-900 border border-purple-600 rounded-lg">
                <p className="text-purple-200 text-sm">{currentContent.cdnNote}</p>
              </div>
            )}
          </div>

          {/* Poll Section */}
          {currentContent.pollData && (
            <div className="border-t border-gray-600 pt-6">
              <div className="flex items-center justify-between mb-4">
                <h5 className="text-lg font-semibold text-white flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Interactive Poll
                </h5>
                {!activePoll && (
                  <button
                    onClick={handleStartPoll}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <span>Start Poll</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              <div className="p-4 bg-gray-700 rounded-lg">
                <p className="text-gray-300 mb-3">{currentContent.pollData.question}</p>
                
                {currentContent.pollData.type === 'concept-clarifier' && currentContent.pollData.options && (
                  <div className="space-y-2">
                    {currentContent.pollData.options.map((option: string) => (
                      <div key={option} className="p-2 bg-gray-600 rounded border">
                        {option}
                      </div>
                    ))}
                  </div>
                )}
                
                {currentContent.pollData.type === 'strategy-board' && currentContent.pollData.buckets && (
                  <div className="grid grid-cols-3 gap-2">
                    {currentContent.pollData.buckets.map((bucket: string) => (
                      <div key={bucket} className="p-3 bg-gray-600 rounded text-center text-sm">
                        {bucket}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {renderPollResults()}
            </div>
          )}
        </div>
      )}
    </div>
  );
};