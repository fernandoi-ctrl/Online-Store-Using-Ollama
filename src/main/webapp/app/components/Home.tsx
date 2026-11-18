import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../config/store';
import LoginModal from '../modules/login/login-modal';

type Props = {
  username: string;
};

export default function Home({ username }: Props) {
  const [showModalLogin, setModalLogin] = useState(useAppSelector(state => state.authentication.showModalLogin));
  return (
    <>
      {showModalLogin && <LoginModal
        showModal={showModalLogin}
        handleLogin={() => { setModalLogin(false); }}
        handleClose={() => setModalLogin(false)}
      />}
    </>
  );
}
