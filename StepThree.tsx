import React from 'react';
import { useNavigate } from 'react-router-dom';
const StepFour = ({
  selectedTimePeriod,
  setSelectedTimePeriod
}) => {
  const navigate = useNavigate();
  const handleSelectChange = e => {
    setSelectedTimePeriod(e.target.value);
  };
  return <div className="flex flex-col flex-1 p-6">
      <div className="flex items-center mb-2">
        <h2 className="text-xl font-semibold">Welcome, Alex! </h2>
        <span className="text-yellow-500 ml-1">⭐</span>
      </div>
      <p className="text-gray-700 mb-6">
        Use AI to track your achievements across the Microsoft Suite.
      </p>
      <div className="bg-white rounded-lg p-6 shadow-sm max-w-2xl mx-auto w-full">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Select Time Period</h3>
          <p className="text-sm text-gray-600">Step 4 of 4</p>
        </div>
        <div className="mb-6">
          <p className="mb-4 font-medium">
            Select the time period you want to generate data for:
          </p>
          <div className="relative">
            <select value={selectedTimePeriod} onChange={handleSelectChange} className="block appearance-none w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
              <option value="week">Past week</option>
              <option value="month">Past month</option>
              <option value="sixMonths">Past 6 months</option>
              <option value="year">Past 1 year</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <button className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 transition-colors" onClick={() => navigate('/step3')}>
            &lt; Back
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors" onClick={() => navigate('/goals')}>
            Next &gt;
          </button>
        </div>
      </div>
    </div>;
};
export default StepFour;