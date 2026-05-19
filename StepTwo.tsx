import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Square } from 'lucide-react';
const StepOne = ({
  selectedTools,
  setSelectedTools
}) => {
  const navigate = useNavigate();
  const handleCheckboxChange = tool => {
    setSelectedTools({
      ...selectedTools,
      [tool]: !selectedTools[tool]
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
          <h3 className="text-lg font-semibold">Select Your Data Sources</h3>
          <p className="text-sm text-gray-600">Step 1 of 4</p>
        </div>
        <div className="mb-6">
          <p className="mb-4 font-medium">
            Select which tools you want to pull achievements from:
          </p>
          <div className="space-y-3">
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('teams')}>
                {selectedTools.teams ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Microsoft Teams</span>
            </div>
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('github')}>
                {selectedTools.github ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Github</span>
            </div>
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('outlook')}>
                {selectedTools.outlook ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Microsoft Outlook</span>
            </div>
            <div className="flex items-center">
              <button className="mr-2 text-indigo-600" onClick={() => handleCheckboxChange('calendar')}>
                {selectedTools.calendar ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <span>Calendar</span>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors" onClick={() => navigate('/step2')}>
            Next &gt;
          </button>
        </div>
      </div>
    </div>;
};
export default StepOne;