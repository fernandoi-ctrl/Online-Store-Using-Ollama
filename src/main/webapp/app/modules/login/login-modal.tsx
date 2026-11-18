import React, { useState } from 'react';
import { Button } from 'reactstrap';

type ILoginModalProps = {
  handleLogin: (u: string, p: string, a: boolean) => void;
  showModal: boolean;
  handleClose: () => void;
};

export const LoginModal = (props: ILoginModalProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    props.handleLogin(username, password, true);
  };

  return (
    <div>
      {/* Overlay oscuro */}
      <div
        style={{
          position: 'fixed',
          color: 'black',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(2px)',
          zIndex: 1040,
          display: props.showModal ? 'block' : 'none',
        }}
        onClick={props.handleClose}
      />

      {/* Modal estilo Amazon */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          color: 'black',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#fff',
          padding: '35px 30px',
          zIndex: 1050,
          display: props.showModal ? 'block' : 'none',
          minWidth: '350px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2), 0 5px 10px rgba(0,0,0,0.1)',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        {/* Logo estilo Amazon */}
        <h2
          style={{
            textAlign: 'center',
            fontWeight: 600,
            marginBottom: '25px',
          }}
        >
          Sign-In
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div style={{ marginBottom: '18px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600 }}>Email or username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                marginTop: '6px',
                borderRadius: '8px',
                border: '1px solid #ccc',
                outline: 'none',
                fontSize: '14px',
              }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '14px', fontWeight: 600 }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                marginTop: '6px',
                borderRadius: '8px',
                border: '1px solid #ccc',
                outline: 'none',
                fontSize: '14px',
              }}
            />
          </div>

          {/* Botón Amazon amarillo */}
          <Button
            type="submit"
            style={{
              width: '100%',
              backgroundColor: '#FFD814',
              borderColor: '#FCD200',
              color: '#111',
              fontWeight: 600,
              padding: '10px',
              borderRadius: '8px',
              marginBottom: '10px',
            }}
          >
            Sign-In
          </Button>

          {/* Cancel */}
          <Button
            type="button"
            onClick={props.handleClose}
            style={{
              width: '100%',
              backgroundColor: '#e7e9ec',
              borderColor: '#adb1b8',
              color: '#111',
              fontWeight: 500,
              padding: '8px',
              borderRadius: '8px',
            }}
          >
            Cancel
          </Button>

          {/* Texto pequeño estilo Amazon */}
          <p
            style={{
              fontSize: '12px',
              color: '#555',
              marginTop: '18px',
              textAlign: 'center',
            }}
          >
            By continuing, you agree to the Conditions of Use and Privacy Notice.
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
