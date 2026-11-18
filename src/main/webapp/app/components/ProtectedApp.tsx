import { useAppSelector } from "../config/store";
import React from 'react';
export const ProtectedApp = () => {
  const isAuthenticated = useAppSelector(state => state.authentication.isAuthenticated);
  const sessionHasBeenFetched = useAppSelector(state => state.authentication.sessionHasBeenFetched);

  if (!sessionHasBeenFetched) {
    // return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    // return <LoginRedirect />; // Componente que redirige o muestra modal
  }

  // return <YourAppContent />;
  return <div>Hello world</div>;
};