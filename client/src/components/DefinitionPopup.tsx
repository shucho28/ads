import { X } from 'lucide-react';

interface DefinitionPopupProps {
  term: string;
  definition: string;
  onClose: () => void;
}

export const DefinitionPopup = ({ term, definition, onClose }: DefinitionPopupProps) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border border-gray-600 rounded-lg max-w-sm w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="pr-8">
          <h3 className="text-xl font-bold text-primary-400 mb-3">
            {term}
          </h3>
          <p className="text-gray-300 leading-relaxed">
            {definition}
          </p>
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-600">
          <button
            onClick={onClose}
            className="w-full btn-primary"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};