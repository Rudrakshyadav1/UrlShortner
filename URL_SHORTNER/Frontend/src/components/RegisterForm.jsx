import React, { useState } from 'react';
import { register } from '../api/user.api';
import { useNavigate } from '@tanstack/react-router';

const RegisterForm = () => {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const response = await register(email, password, firstname, lastname);
      if (response) {
        setMessage('Registration successful!');
        navigate({ to: '/dashboard' });
      } else {
        setMessage('Registration failed.');
      }
    } catch (err) {
      setMessage('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="w-full max-w-md bg-gray-900 p-8 rounded-xl shadow-lg text-white space-y-6"
    >
      <h2 className="text-3xl font-semibold text-center">Register</h2>

      {message && (
        <p className="text-sm text-center text-red-400">{message}</p>
      )}

      <div>
        <label htmlFor="firstname" className="block mb-1 text-sm text-gray-300">
          First Name
        </label>
        <input
          id="firstname"
          type="text"
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
          required
          className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="lastname" className="block mb-1 text-sm text-gray-300">
          Last Name
        </label>
        <input
          id="lastname"
          type="text"
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
          required
          className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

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
        className="w-full py-2 bg-green-600 hover:bg-green-700 rounded text-white font-semibold transition disabled:opacity-50"
      >
        {loading ? 'Registering...' : 'Register'}
      </button>

      <button
        type="button"
        onClick={() => navigate({ to: '/auth', search: { type: 'login' } })}
        className="text-blue-500 w-full justify-center cursor-pointer"
      >
        Already have an account? Login
      </button>
    </form>
  );
};

export default RegisterForm;
