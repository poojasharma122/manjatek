import React, { useState } from 'react';
import { Button, Form, FormGroup, Label, Input, Alert, Modal, ModalHeader, ModalBody } from 'reactstrap';
import { auth } from './FirebaseCredentials'
import { sendPasswordResetEmail } from 'firebase/auth'; // Import the function

export default function ForgotPassword({ emailValue, modalOpen, toggleModal }) {
  const [resetPasswordStatus, setResetPasswordStatus] = useState('');

  async function handleForgotPassword(event) {
    event.preventDefault();
    const { email } = event.target.elements;

    try {
      // Use the imported function with the auth object
      await sendPasswordResetEmail(auth, email.value);
      setResetPasswordStatus('Egy jelszó-visszaállító linket küldtünk az e-mail címedre.');
    } catch (resetError) {
      setResetPasswordStatus('Hiba történt a jelszó-visszaállító e-mail küldésekor.');
    }
  }

  return (
    <Modal isOpen={modalOpen} toggle={toggleModal}>
      <ModalHeader toggle={toggleModal}>Elfelejtett jelszó?</ModalHeader>
      <ModalBody>
        <Form onSubmit={handleForgotPassword}>
          {resetPasswordStatus && (
            <Alert color={resetPasswordStatus.startsWith('Hiba') ? 'danger' : 'success'}>
              {resetPasswordStatus}
            </Alert>
          )}
          <FormGroup>
            <Label for="forgotPasswordEmail">E-mail</Label>
            <Input
              type="email"
              name="email"
              id="forgotPasswordEmail"
              placeholder="Email"
              defaultValue={emailValue}
              required
            />
          </FormGroup>
          <Button type="submit">Visszaállító link küldése</Button>
        </Form>
      </ModalBody>
    </Modal>
  );
}
