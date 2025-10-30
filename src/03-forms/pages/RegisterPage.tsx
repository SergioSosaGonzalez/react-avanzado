import '../styles/styles.css';
import { useForm } from '../hooks/useForm';
import { type FormEvent } from 'react';

export const RegisterPage = () => {
  const {
    name,
    email,
    password1,
    password2,
    onChange,
    resetForm,
    isValidEmail,
  } = useForm({
    name: '',
    email: '',
    password1: '',
    password2: '',
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div>
      <h1>Register Page</h1>
      <form onSubmit={onSubmit} noValidate>
        <input
          type='text'
          placeholder='Name'
          value={name}
          onChange={onChange}
          name='name'
          className={`${name.trim().length <= 0 ? 'has-error' : ''}`}
        />
        {name.trim().length <= 0 && <span>Este campo es necesario</span>}
        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={onChange}
          name='email'
          className={`${
            email.trim().length <= 0 || !isValidEmail(email) ? 'has-error' : ''
          }`}
        />
        {email.trim().length <= 0 && <span>Este campo es necesario</span>}
        {!isValidEmail(email) && <span>Email no es válido</span>}
        <input
          type='password'
          placeholder='Password'
          value={password1}
          onChange={onChange}
          name='password1'
          className={`${password1.trim().length <= 0 ? 'has-error' : ''}`}
        />
        {password1.trim().length <= 0 && <span>Este campo es necesario</span>}
        {password1.trim().length < 6 && password1.trim().length > 0 && (
          <span>El password debe tener al menos 6 caracteres</span>
        )}
        <input
          type='password'
          placeholder='Repeat Password'
          value={password2}
          onChange={onChange}
          name='password2'
          className={`${password2.trim().length <= 0 ? 'has-error' : ''}`}
        />
        {password2.trim().length <= 0 && <span>Este campo es necesario</span>}
        {password2.trim().length > 0 &&
          password2.trim() !== password1.trim() && (
            <span>Los passwords no coinciden</span>
          )}
        <button type='submit'>Register</button>
        <button type='button' onClick={resetForm}>
          Reset
        </button>
      </form>
    </div>
  );
};
