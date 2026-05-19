import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Square } from 'lucide-react';
const StepTwo = ({
  selectedTracking,
  setSelectedTracking
}) => {
  const navigate = useNavigate();
  const handleCheckboxChange = option => {
    setSelectedTracking({
      ...selectedTracking,
      [option]: !selectedTracking[option]
    });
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
          <h3 className="text-lg font-semibold">Configure Tracking Options</h3>
          <p className="text-sm text-gray-600">Step 2 of 4</p>
        </div>
        <div className="mb-6">
          <p className="mb-4 font-medium">Select what you want to track:</p>
          <div className="space-y-3">
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('meetings')}>
                {selectedTracking.meetings ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Meetings attended</span>
            </div>
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('commits')}>
                {selectedTracking.commits ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Commit history</span>
            </div>
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('deliverables')}>
                {selectedTracking.deliverables ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Completed deliverables</span>
            </div>
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('projects')}>
                {selectedTracking.projects ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Project activity</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <button className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 transition-colors" onClick={() => navigate('/step1')}>
            &lt; Back
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors" onClick={() => navigate('/step3')}>
            Next &gt;
          </button>
        </div>
      </div>
    </div>;
};
export default StepTwo;