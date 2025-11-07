
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PACKETS } from '../constants';

const Home: React.FC = () => {
  const firstCandidateToken = MOCK_PACKETS[1].id; // Use 'pkt_2' as an example candidate

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 p-10 bg-white shadow-lg rounded-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Onboarding Portal
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Select your user journey
          </p>
        </div>
        <div className="flex flex-col space-y-4">
          <Link
            to="/admin/packets"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Admin View
          </Link>
          <Link
            to={`/onboard/${firstCandidateToken}`}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Candidate View (Demo)
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
