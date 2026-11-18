// AppMinimal.tsx - Para test rápido
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../modules/login/login';

const AppMinimal = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f0f0f0',
        padding: '20px',
      }}
    >
      <h1 style={{ color: 'blue' }}>APP MINIMAL FUNCIONA</h1>
      <Routes>
        <Route
          path="/login"
          element={
            <div style={{ border: '2px solid red', padding: '20px', background: 'white' }}>
              <h2>RUTA LOGIN</h2>
              <Login />
            </div>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
};

export default AppMinimal;
