import { CheckCircle, MessageCircle } from 'lucide-react';

export const Phase3Wrapup = () => {
  const flowchartSteps = [
    'User Watches CTV',
    'CMP (Consent)',
    'Ad Request',
    'SSP',
    'Ad Exchange', 
    'DSP',
    'The Auction (RTB)',
    'Winning Ad',
    'Ad Delivery',
    'Ad Plays',
    'Verification'
  ];

  return (
    <div className="bg-gray-800 rounded-lg p-8 h-full flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full text-center">
        <h2 className="text-4xl font-bold text-white mb-8">
          Phase 3: Complete Picture
        </h2>
        
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-primary-400 mb-6">
            The Complete Ad Journey
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {flowchartSteps.map((step, index) => (
              <div key={step} className="relative">
                <div className="flowchart-node active text-sm">
                  <div className="flex items-center justify-center mb-1">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-1" />
                    <span className="font-medium">{index + 1}</span>
                  </div>
                  <div>{step}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-primary-900 border border-primary-600 rounded-lg">
            <h4 className="text-xl font-semibold text-primary-200 mb-3">
              Key Takeaways
            </h4>
            <ul className="text-primary-100 text-left space-y-2">
              <li>• CTV advertising involves multiple specialized platforms working together</li>
              <li>• Real-time bidding happens in milliseconds for each ad opportunity</li>
              <li>• Privacy and consent management are fundamental to the process</li>
              <li>• Regional differences create unique challenges and opportunities</li>
              <li>• Third-party verification ensures quality and compliance</li>
            </ul>
          </div>

          <div className="p-6 bg-gray-700 border border-gray-600 rounded-lg">
            <div className="flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-white mr-2" />
              <h4 className="text-xl font-semibold text-white">
                Open Floor for Questions
              </h4>
            </div>
            <p className="text-gray-300">
              The presenter will now open the floor for questions and discussion about 
              CTV advertising, regional challenges, and industry trends.
            </p>
          </div>

          <div className="text-center">
            <p className="text-2xl font-semibold text-white mb-2">
              Thank you for participating!
            </p>
            <p className="text-gray-400">
              Continue the conversation and explore these concepts in your work
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};