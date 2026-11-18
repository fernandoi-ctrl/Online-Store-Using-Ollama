import React, { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from '../../config/store';
import { LoginModal } from './login-modal';
import { login } from '../../shared/reducers/authentication'; // <-- AJUSTA RUTA si cambia

export const Login = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();

  const [showModal, setShowModal] = useState(true);

  const isAuthenticated = useAppSelector(state => state.authentication.isAuthenticated);
  const loginError = useAppSelector(state => state.authentication.loginError);
  const loading = useAppSelector(state => state.authentication.loading);
  const navigate = useNavigate();
  const { from } = location.state || { from: { pathname: '/' } };

  const handleLogin = (username: string, password: string, rememberMe: boolean) => {
    dispatch(login(username, password, rememberMe));
  };

  const handleClose = () => {
    setShowModal(false);
    navigate('/home');
  };

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return <LoginModal showModal={showModal} handleLogin={handleLogin} handleClose={handleClose} loginError={loginError} loading={loading} />;
};

export default Login;
