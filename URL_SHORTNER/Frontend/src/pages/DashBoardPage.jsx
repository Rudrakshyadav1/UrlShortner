import React from 'react';
import UrlForm from '../components/UrlForm.jsx';

const DashBoardPage = () => {
  return (
    <div className="bg-black w-full min-h-screen flex flex-col items-center justify-center text-white px-4 sm:px-6 md:px-8">
      <div className="w-full max-w-4xl flex flex-col items-center gap-8">
        <UrlForm />
      </div>
    </div>
  );
};

export default DashBoardPage;
