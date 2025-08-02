import React from 'react';
import { useSearch } from '@tanstack/react-router';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

const AuthPage = () => {
  const { type = 'login' } = useSearch({ from: '/auth' });
  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center text-white px-4">
      {type === 'register' ? <RegisterForm /> : <LoginForm />}
    </div>
  );
};

export default AuthPage;
