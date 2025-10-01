import React, { useState } from 'react';
import { Button, Alert } from 'reactstrap';
import { auth } from './FirebaseCredentials'

export default function Logout() {
  const [error, setError] = useState('');

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (logoutError) {
      setError('Hiba történt a kijelentkezés során');
    }
  };

  return (
    <div>
      {error && <Alert color="danger">{error}</Alert>}
      <Button color="primary" onClick={handleLogout}>
        Kijelentkezés
      </Button>
    </div>
  );
}