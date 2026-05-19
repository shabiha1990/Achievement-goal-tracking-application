import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Square } from 'lucide-react';
const ConsentScreen = ({
  hasConsent,
  setHasConsent
}) => {
  const navigate = useNavigate();
  const [isChecked, setIsChecked] = useState(hasConsent);
  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };
  const handleContinue = () => {
    if (isChecked) {
      setHasConsent(true);
      navigate('/step1');
    }
  };
  return <div className="flex flex-col flex-1 p-6">
      <div className="flex items-center mb-2">
        <h2 className="text-xl font-semibold">
          Welcome to Achievement Tracker
        </h2>
      </div>
      <p className="text-gray-700 mb-6">
        Use AI to track your achievements across the Microsoft Suite.
      </p>
      <div className="bg-white rounded-lg p-6 shadow-sm max-w-2xl mx-auto w-full">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Data Consent</h3>
          <p className="text-sm text-gray-600">Required before proceeding</p>
        </div>
        <div className="mb-6">
          <p className="mb-4">
            Achievement Tracker uses artificial intelligence to analyze your
            activity data across Microsoft products to identify and highlight
            your professional achievements.
          </p>
          <p className="mb-4">
            By continuing, you agree to allow the application to:
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>Access your Microsoft account data</li>
            <li>Analyze patterns in your work activities</li>
            <li>Generate reports based on this analysis</li>
            <li>Store this information securely in your account</li>
          </ul>
          <p className="mb-6">
            You can withdraw consent at any time by visiting your account
            settings.
          </p>
          <div className="flex items-center mb-4">
            <button className="mr-2 text-indigo-600" onClick={handleCheckboxChange}>
              {isChecked ? <CheckSquare size={20} /> : <Square size={20} />}
            </button>
            <span>
              I consent to the collection and processing of my data as described
              above
            </span>
          </div>
        </div>
        <div className="flex justify-end">
          <button className={`px-4 py-2 rounded-md transition-colors ${isChecked ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`} onClick={handleContinue} disabled={!isChecked}>
            Continue &gt;
          </button>
        </div>
      </div>
    </div>;
};
export default ConsentScreen;