import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App/App.tsx';
import './App/global.scss';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);