import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import AllState from './Context/State/AllState';
import './index.css'


ReactDOM.render(
  <React.StrictMode>
    <AllState>
    <App />
    </AllState>
  </React.StrictMode>,
  document.getElementById('root')
);
