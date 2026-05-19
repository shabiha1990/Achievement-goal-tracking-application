import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Trash2Icon } from 'lucide-react';
const GoalScreen = ({
  userGoals,
  setUserGoals
}) => {
  const navigate = useNavigate();
  const [newGoalText, setNewGoalText] = useState('');
  // Function to determine if a goal is quantitative
  const isQuantitativeGoal = text => {
    // Check if the text contains percentages or numbers
    return /\d+%|\d+\s*percent|\d+\s*points|\d+\s*level/i.test(text);
  };
  // Extract numeric value from goal text if quantitative
  const extractTargetValue = text => {
    const matches = text.match(/(\d+)%|(\d+)\s*percent|(\d+)\s*points|(\d+)\s*level/i);
    if (matches) {
      // Return the first captured number
      for (let i = 1; i < matches.length; i++) {
        if (matches[i]) return parseInt(matches[i]);
      }
    }
    return 100; // Default value if no number is found
  };
  // Generate related achievements for qualitative goals
  const generateRelatedAchievements = goalText => {
    // Sample achievements based on common professional goals
    //const leadershipAchievements = ['Led 4 cross-functional team meetings', 'Mentored 2 junior team members', 'Improved team collaboration processes'];
    //const communicationAchievements = ['Presented at 3 department meetings', 'Improved client communication response time by 25%', 'Created comprehensive documentation for team processes'];
    //const skillAchievements = ['Completed advanced training course', 'Applied new techniques to 2 major projects', 'Shared knowledge with team through internal workshop'];
    // Match goal text to achievement types
    if (/lead|manage|direct|guide/i.test(goalText)) {
      return leadershipAchievements;
    } else if (/communicat|speak|present|write/i.test(goalText)) {
      return communicationAchievements;
    } else {
      return skillAchievements;
    }
  };
  const handleAddGoal = () => {
    if (newGoalText.trim()) {
      const quantitative = isQuantitativeGoal(newGoalText);
      const newGoal = {
        id: Date.now(),
        text: newGoalText,
        isQuantitative: quantitative
      };
      // Add specific properties based on goal type
      if (quantitative) {
        const target = extractTargetValue(newGoalText);
        newGoal.target = target;
        newGoal.current = Math.floor(Math.random() * (target - 20)) + 20; // Random current value that's not too far from target
      } else {
        newGoal.relatedAchievements = generateRelatedAchievements(newGoalText);
      }
      setUserGoals([...userGoals, newGoal]);
      setNewGoalText('');
    }
  };
  const handleRemoveGoal = id => {
    setUserGoals(userGoals.filter(goal => goal.id !== id));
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
          <h3 className="text-lg font-semibold">Set Your Professional Goals</h3>
          <p className="text-sm text-gray-600">Optional step</p>
        </div>
        <div className="mb-6">
          <p className="mb-4 font-medium">
            Add goals to track your progress against:
          </p>
          <div className="space-y-4 mb-6">
            {userGoals.map(goal => <div key={goal.id} className="flex items-center justify-between border p-3 rounded-md">
                <div className="flex-1 pr-4">
                  <h4 className="font-medium">{goal.text}</h4>
                  {goal.isQuantitative && <p className="text-sm text-gray-600">
                      Progress: {goal.current}/{goal.target} (
                      {Math.round(goal.current / goal.target * 100)}%)
                    </p>}
                  {!goal.isQuantitative && goal.relatedAchievements && <div className="text-sm text-gray-600 mt-1">
                      <p className="font-medium">Related achievements:</p>
                      <ul className="list-disc pl-5 mt-1">
                        {goal.relatedAchievements.slice(0, 2).map((achievement, idx) => <li key={idx}>{achievement}</li>)}
                        {goal.relatedAchievements.length > 2 && <li>...</li>}
                      </ul>
                    </div>}
                </div>
                <button onClick={() => handleRemoveGoal(goal.id)} className="text-red-500 hover:text-red-700 flex-shrink-0">
                  <Trash2Icon size={18} />
                </button>
              </div>)}
          </div>
          <div className="border-t pt-4">
            <h4 className="font-medium mb-2">Add New Goal</h4>
            <div className="flex flex-col space-y-3">
              <div>
                <textarea placeholder="Enter your professional goal (e.g., 'Improve coding skills by 75%' or 'Become a better team leader')" value={newGoalText} onChange={e => setNewGoalText(e.target.value)} className="border p-2 rounded-md w-full h-24 resize-none" />
                <p className="text-xs text-gray-500 mt-1">
                  Tip: For measurable goals, include percentages or numbers
                  (e.g., "by 80%"). For qualitative goals, just describe what
                  you want to achieve.
                </p>
              </div>
              <button onClick={handleAddGoal} disabled={!newGoalText.trim()} className={`flex items-center justify-center p-2 rounded-md ${newGoalText.trim() ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
                <PlusCircle size={16} className="mr-2" />
                Add Goal
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <button className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 transition-colors" onClick={() => navigate('/step4')}>
            &lt; Back
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors" onClick={() => navigate('/results')}>
            Finish &gt;
          </button>
        </div>
      </div>
    </div>;
};
export default GoalScreen;