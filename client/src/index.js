import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import UserState from './context/User/userState';

ReactDOM.render(
  <React.Fragment>
    <UserState>
      <App />
    </UserState>
  </React.Fragment>,
  document.getElementById('root')
);

