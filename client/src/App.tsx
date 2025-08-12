import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { PresenterView } from './components/PresenterView';
import { AudienceView } from './components/AudienceView';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/presenter" element={<PresenterView />} />
          <Route path="/audience" element={<AudienceView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;