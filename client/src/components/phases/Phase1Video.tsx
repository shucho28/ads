import { useEffect, useState } from 'react';

interface Phase1VideoProps {
  onAdvanceStep: (step: any) => void;
  currentStep: any;
}

export const Phase1Video = ({ onAdvanceStep }: Phase1VideoProps) => {
  const [videoStarted, setVideoStarted] = useState(false);

  useEffect(() => {
    if (!videoStarted) {
      setVideoStarted(true);
      onAdvanceStep({
        phase: 'phase1',
        title: 'The Evolution of Digital Advertising',
        description: 'Understanding how we got to connected TV advertising'
      });
    }
  }, [videoStarted, onAdvanceStep]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-800 rounded-lg p-6">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          Phase 1: The Evolution of Digital Advertising
        </h2>
        
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/7d3VAYGnXjY?autoplay=1&controls=0&showinfo=0&rel=0&modestbranding=1"
            title="The Evolution of Digital Advertising"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-gray-300 text-lg">
            Watch this video to understand the journey from traditional to digital advertising
          </p>
          <div className="mt-4 p-4 bg-primary-900 border border-primary-600 rounded-lg">
            <p className="text-primary-200 text-sm">
              <strong>Duration:</strong> 5 minutes | 
              <strong> Focus:</strong> How advertising evolved to reach connected TV
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};