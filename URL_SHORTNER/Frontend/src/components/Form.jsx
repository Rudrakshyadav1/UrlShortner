import React, { useState } from 'react'
import axios from 'axios'
import { useMutation } from '@tanstack/react-query'
import { axiosInstance } from '../utils/axiosInstance'
const UrlForm = () => {
  const [url, setUrl] = useState("")
  const [shortUrl, setShortUrl] = useState("")
  const [copyStatus, setCopyStatus] = useState("")
  const baseUrl=axiosInstance;
  const mutation = useMutation({
    mutationFn: async (url) => {
      const response = await baseUrl.post(
        `/api/create`,
        { url }
      )
      return response.data.shortUrl
    },
    onSuccess: (data) => {
      setShortUrl(data)
    },
    onError: (error) => {
      console.error('Error shortening URL:', error)
      alert('There was an error shortening the URL.')
    }
  })
  const handleChange = (e) => {
    setUrl(e.target.value)
  }
  const submitHandler = (e) => {
    e.preventDefault()
    if (!url) {
      alert('Please enter a URL')
      return
    }
    mutation.mutate(url) 
  }
  const handleCopy = () => {
    if (shortUrl) {
      navigator.clipboard.writeText(shortUrl)
        .then(() => {
          setCopyStatus('Copied!')
          setTimeout(() => setCopyStatus(''), 2000)
        })
        .catch((err) => {
          console.error('Failed to copy:', err)
          setCopyStatus('Failed to copy')
        })
    }
  }
  return (
    <div className="w-full max-w-xl mx-auto py-8 px-4">
      <form onSubmit={submitHandler}>
        <input
          type="text"
          value={url}
          onChange={handleChange}
          placeholder="Enter your long URL..."
          className="w-full p-4 bg-gray-800 text-white placeholder-gray-400 rounded-lg text-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 transition duration-200 p-4 rounded-lg text-xl font-semibold"
          disabled={mutation.isLoading} 
        >
          {mutation.isLoading ? 'Shortening URL...' : 'Shorten URL'}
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
              onClick={handleCopy}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200"
              aria-label="Copy to clipboard"
            >
              {copyStatus ? copyStatus : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UrlForm
