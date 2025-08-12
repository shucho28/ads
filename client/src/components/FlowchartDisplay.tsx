import { ChevronDown } from 'lucide-react';

interface FlowchartNode {
  id: string;
  label: string;
  description?: string;
}

const flowchartNodes: FlowchartNode[] = [
  { id: 'user-watches', label: 'User Watches CTV', description: 'Viewer starts watching content' },
  { id: 'cmp', label: 'CMP', description: 'Consent Management Platform' },
  { id: 'ad-request', label: 'Ad Request', description: 'Request for advertisement' },
  { id: 'ssp', label: 'SSP', description: 'Supply-Side Platform' },
  { id: 'ad-exchange', label: 'Ad Exchange', description: 'Digital marketplace' },
  { id: 'dsp', label: 'DSP', description: 'Demand-Side Platform' },
  { id: 'auction', label: 'The Auction (RTB)', description: 'Real-Time Bidding' },
  { id: 'winning-ad', label: 'Winning Ad', description: 'Highest bidder wins' },
  { id: 'ad-delivery', label: 'Ad Delivery', description: 'Ad is delivered to viewer' },
  { id: 'ad-plays', label: 'Ad Plays', description: 'Advertisement is shown' },
  { id: 'verification', label: 'Verification', description: 'Third-party verification' }
];

interface FlowchartDisplayProps {
  nodes: Record<string, boolean>;
  currentStep: any;
}

export const FlowchartDisplay = ({ nodes, currentStep }: FlowchartDisplayProps) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 h-full overflow-y-auto">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">
        The Ad Journey
      </h3>
      
      <div className="space-y-4">
        {flowchartNodes.map((node, index) => (
          <div key={node.id} className="flex flex-col items-center">
            <div className={`flowchart-node w-full max-w-xs ${nodes[node.id] ? 'active' : ''}`}>
              <div className="font-semibold text-sm">{node.label}</div>
              {node.description && (
                <div className="text-xs text-gray-300 mt-1">{node.description}</div>
              )}
            </div>
            
            {index < flowchartNodes.length - 1 && (
              <ChevronDown className={`flowchart-arrow my-2 ${nodes[node.id] ? 'active' : ''}`} />
            )}
          </div>
        ))}
      </div>
      
      {currentStep && (
        <div className="mt-6 p-4 bg-primary-900 border border-primary-600 rounded-lg">
          <h4 className="font-semibold text-primary-200 mb-2">Current Focus</h4>
          <p className="text-primary-100 text-sm">{currentStep.description}</p>
        </div>
      )}
    </div>
  );
};