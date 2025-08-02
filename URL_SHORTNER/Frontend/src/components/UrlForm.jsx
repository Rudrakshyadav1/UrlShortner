import React, { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../utils/axiosInstance';
import { getUrl } from '../api/user.api.js';

const UrlForm = () => {
  const [url, setUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const { data: userUrls, isLoading, isError, refetch } = useQuery({
    queryKey: ['userUrls'],
    queryFn: getUrl,
    refetchOnWindowFocus: false,
    staleTime: 60000,
  });

  const mutation = useMutation({
    mutationFn: async ({ url, customAlias }) => {
      const response = await axiosInstance.post(`/api/create`, {
        url,
        customAlias: customAlias.trim() || undefined,
      });
      return response.data.shortUrl;
    },
    onSuccess: (data) => {
      setShortUrl(data);
      refetch();
    },
    onError: (error) => {
      console.error('Error shortening URL:', error);
      alert(error?.response?.data?.message || 'There was an error shortening the URL.');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) {
      alert('Please enter a URL');
      return;
    }
    mutation.mutate({ url, customAlias });
  };

  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl)
      .then(() => {
        setCopyStatus('Copied!');
        setTimeout(() => setCopyStatus(''), 2000);
      })
      .catch((err) => {
        console.error('Copy failed:', err);
        setCopyStatus('Failed to copy');
      });
  };

  return (
    <div className="w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto py-8 px-4">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter your long URL..."
          className="mb-5 w-full p-4 bg-gray-800 text-white placeholder-gray-400 rounded-lg text-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          value={customAlias}
          onChange={(e) => setCustomAlias(e.target.value)}
          placeholder="Optional: Custom short alias"
          className="mb-5 w-full p-4 bg-gray-800 text-white placeholder-gray-400 rounded-lg text-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={mutation.isLoading}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 transition duration-200 p-4 rounded-lg text-xl font-semibold"
        >
          {mutation.isLoading ? 'Shortening...' : 'Shorten URL'}
        </button>
      </form>

      {shortUrl && (
        <div className="mt-8 flex flex-col items-center space-y-4">
          <p className="text-lg text-gray-300">Shortened URL:</p>
          <div className="flex items-center space-x-4 bg-gray-800 p-2 rounded-lg">
            <input
              value={shortUrl}
              readOnly
              className="text-lg text-blue-400 underline max-w-[300px] sm:max-w-[500px] break-all focus:outline-none"
              aria-label="Shortened URL"
            />
            <button
              onClick={() => handleCopy(shortUrl)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200"
              aria-label="Copy to clipboard"
            >
              {copyStatus || 'Copy'}
            </button>
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-gray-300 mb-4">Your Created URLs</h2>
        {isLoading ? (
          <p className="text-gray-500">Loading your URLs...</p>
        ) : isError ? (
          <p className="text-red-500">There was an error loading your URLs</p>
        ) : (
          <ul className="space-y-4">
            {userUrls?.map((urlItem, index) => (
              <li key={index} className="flex items-center justify-between bg-gray-800 p-4 rounded-lg">
                <div className="space-x-2">
                  <span className="text-gray-300">Original URL: </span>
                  <span className="text-blue-400">{urlItem.original_url}</span>
                </div>
                <div className="space-x-2">
                  <span className="text-gray-300">Shortened URL: </span>
                  <span className="text-blue-400">{urlItem.short_url}</span>
                </div>
                <button
                  onClick={() => handleCopy(urlItem.short_url)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                >
                  Copy
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default UrlForm;
