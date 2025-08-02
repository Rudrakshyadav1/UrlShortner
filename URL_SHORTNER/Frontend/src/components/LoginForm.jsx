import React, { useState } from 'react';
import { login } from '../api/user.api';
import { useDispatch, useSelector } from 'react-redux';
import { login_redux } from '../store/slice/authSlice.js';
import { useNavigate } from '@tanstack/react-router';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      const response = await login(email, password);
      if (response) {
        dispatch(login_redux(response.user._id));
        setMessage('Login successful!');
        navigate({ to: '/dashboard' });
      } else {
        setMessage('Invalid credentials.');
      }
    } catch (err) {
      setMessage('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="w-full max-w-md bg-gray-900 p-8 rounded-xl shadow-lg text-white space-y-6"
    >
      <h2 className="text-3xl font-semibold text-center">Login</h2>

      {message && (
        <p className="text-sm text-center text-red-400">{message}</p>
      )}

      <div>
        <label htmlFor="email" className="block mb-1 text-sm text-gray-300">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="password" className="block mb-1 text-sm text-gray-300">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold transition disabled:opacity-50"
      >
        {loading ? 'Logging in...' : 'Login'}
      </button>

      <button
        type="button"
        onClick={() => navigate({ to: '/auth', search: { type: 'register' } })}
        className="text-blue-500 w-full justify-center cursor-pointer"
      >
        Don't have an account?
      </button>
    </form>
  );
};

export default LoginForm;
