import React from 'react';
import { HeroUIProvider } from '@heroui/react';
import AnomalyDetailPage from './pages/AnomalyDetailPage';

function App() {
  return (
    <HeroUIProvider>
      <AnomalyDetailPage />
    </HeroUIProvider>
  );
}

export default App;

