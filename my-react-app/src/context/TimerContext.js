// src/context/TimerContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TimerContext = createContext();

export const TimerProvider = ({ children }) => {
  const [timerStarted, setTimerStarted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let timeout;
    if (timerStarted) {
      timeout = setTimeout(() => {
        navigate('/register');
      }, 10000); // 30 seconds
    }
    return () => clearTimeout(timeout);
  }, [timerStarted, navigate]);

  const startRegisterTimer = () => {
    if (!timerStarted) setTimerStarted(true);
  };

  return (
    <TimerContext.Provider value={{ startRegisterTimer }}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => useContext(TimerContext);
