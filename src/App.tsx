import { NavLink, Route, Routes } from 'react-router-dom';
import ViewerPage from './pages/ViewerPage';

export default function App() {
  return (
    <div className="app">
      <nav>
        <strong>Satellite viewer</strong>
        <NavLink to="/">Map</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<ViewerPage />} />
        <Route path="/about" element={<p className="about">View GeoTIFF imagery over OpenStreetMap.</p>} />
      </Routes>
    </div>
  );
}
