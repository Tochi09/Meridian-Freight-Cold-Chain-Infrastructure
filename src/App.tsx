import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { CorridorsPage } from './pages/CorridorsPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { DispatchPage } from './pages/DispatchPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<OverviewPage />} />
            <Route path="/corridors" element={<CorridorsPage />} />
            <Route path="/capabilities" element={<CapabilitiesPage />} />
            <Route path="/dispatch" element={<DispatchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
