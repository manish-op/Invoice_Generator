import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.css'

import 'bootstrap/dist/js/bootstrap.bundle.js';

import './index.css';
import { AppContext } from '../../../IV/invoice-gen-web-app/invoice-generator-v2/src/context/AppContext.jsx'



createRoot(document.getElementById('root')).render(
  <AppContext>
    <App />
  </AppContext>,
)
