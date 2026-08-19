import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from '@/pages/Index';
import Schedule from '@/pages/Schedule';
import PaintCorrection from '@/pages/PaintCorrection';
import MobileDetailing from '@/pages/MobileDetailing';
import CeramicCoating from '@/pages/CeramicCoating';
import Reviews from '@/pages/Reviews';
import Contact from '@/pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/paint-correction" element={<PaintCorrection />} />
        <Route path="/mobile-detailing" element={<MobileDetailing />} />
        <Route path="/ceramic-coating" element={<CeramicCoating />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
