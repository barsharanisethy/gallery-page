import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {SessionContextProvider}  from "@supabase/auth-helpers-react";
import { createClient } from '@supabase/supabase-js';

const supabase=createClient("https://avetlvuwbulvlfdlnrhh.supabase.co","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2ZXRsdnV3YnVsdmxmZGxucmhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4NjY2MDQsImV4cCI6MjA3NDQ0MjYwNH0.GSmaOr5ZtmSf0_go0_svVz-4rH_oiRTpAUv99jhQPS8")
 
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <SessionContextProvider supabaseClient={supabase}>
      <App />
  
    </SessionContextProvider>
    
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
