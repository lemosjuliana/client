import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import EventsUser from './pages/EventsUser';
import EventsAdmin from './pages/EventsAdmin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<EventsUser />} />
        <Route path="/admin/events" element={<EventsAdmin />} />
      </Routes>
    </Router>
  );
}
