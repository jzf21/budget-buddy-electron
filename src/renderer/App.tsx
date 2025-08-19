import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import { FinanceTracker } from '../components/FinanceTracker';
import './App.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FinanceTracker />} />
      </Routes>
    </Router>
  );
}
