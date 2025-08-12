import { useNavigate } from 'react-router-dom';
import { Monitor, Smartphone } from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            CTV Advertising
          </h1>
          <h2 className="text-3xl text-primary-400 mb-6">
            Interactive Learning Session
          </h2>
          <p className="text-gray-300 text-lg max-w-lg mx-auto">
            Join our educational journey through the world of Connected TV advertising.
            Learn how ads reach your screen in real-time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div 
            onClick={() => navigate('/presenter')}
            className="group cursor-pointer bg-gray-800 hover:bg-gray-700 border-2 border-gray-600 hover:border-primary-500 rounded-xl p-8 transition-all duration-300 transform hover:scale-105"
          >
            <div className="text-center">
              <Monitor className="w-16 h-16 text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-3">Presenter View</h3>
              <p className="text-gray-300 mb-4">
                Control the presentation flow and display content to your audience
              </p>
              <div className="inline-block bg-primary-600 text-white px-4 py-2 rounded-lg font-medium">
                Start Presenting
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate('/audience')}
            className="group cursor-pointer bg-gray-800 hover:bg-gray-700 border-2 border-gray-600 hover:border-primary-500 rounded-xl p-8 transition-all duration-300 transform hover:scale-105"
          >
            <div className="text-center">
              <Smartphone className="w-16 h-16 text-primary-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-white mb-3">Audience View</h3>
              <p className="text-gray-300 mb-4">
                Participate anonymously in polls and interactive activities
              </p>
              <div className="inline-block bg-primary-600 text-white px-4 py-2 rounded-lg font-medium">
                Join Session
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-white mb-2">How it works</h4>
            <p className="text-gray-300 text-sm">
              <strong>Presenters:</strong> Share your screen to display the presentation view
              <br />
              <strong>Audience:</strong> Use your phone to interact anonymously and safely
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};