import React from 'react';
const ProgressGraph = ({
  userGoals
}) => {
  // Get only quantitative goals for progress tracking
  const quantitativeGoals = userGoals.filter(goal => goal.isQuantitative);
  // Calculate the overall progress as average of all quantitative goals
  const calculateOverallProgress = () => {
    if (quantitativeGoals.length === 0) return 0;
    const sum = quantitativeGoals.reduce((total, goal) => {
      return total + goal.current / goal.target * 100;
    }, 0);
    return Math.round(sum / quantitativeGoals.length);
  };
  const overallProgress = calculateOverallProgress();
  // If there are no quantitative goals, show a message for qualitative goals instead
  if (quantitativeGoals.length === 0 && userGoals.length > 0) {
    return <div className="bg-white rounded-lg p-5 shadow-sm mb-6">
        <h3 className="font-semibold text-lg mb-4">Goal Achievements</h3>
        <p className="text-gray-600 mb-4">
          Your goals are qualitative in nature. We're tracking related
          achievements to help you measure progress.
        </p>
        <div className="space-y-4">
          {userGoals.map(goal => <div key={goal.id} className="border-t pt-4">
              <h4 className="font-medium">{goal.text}</h4>
              {goal.relatedAchievements && <ul className="list-disc pl-5 mt-2 space-y-1">
                  {goal.relatedAchievements.map((achievement, idx) => <li key={idx} className="text-sm text-gray-700">
                      {achievement}
                    </li>)}
                </ul>}
            </div>)}
        </div>
      </div>;
  }
  // If there are no goals at all, show a message
  if (userGoals.length === 0) {
    return <div className="bg-white rounded-lg p-5 shadow-sm mb-6">
        <h3 className="font-semibold text-lg mb-4">Goal Progress</h3>
        <p className="text-gray-600">
          You haven't set any goals yet. Return to the goals screen to add some
          professional goals.
        </p>
      </div>;
  }
  return <div className="bg-white rounded-lg p-5 shadow-sm mb-6">
      <h3 className="font-semibold text-lg mb-4">Progress Toward Goals</h3>
      {quantitativeGoals.length > 0 && <div className="mb-6">
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm font-medium">{overallProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-indigo-600 h-2.5 rounded-full" style={{
          width: `${overallProgress}%`
        }}></div>
          </div>
        </div>}
      <div className="space-y-4">
        {quantitativeGoals.map(goal => {
        const percentage = Math.round(goal.current / goal.target * 100);
        return <div key={goal.id}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">{goal.text}</span>
                <span className="text-sm font-medium">{percentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-green-500 h-2.5 rounded-full" style={{
              width: `${percentage}%`
            }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Current: {goal.current}</span>
                <span>Target: {goal.target}</span>
              </div>
            </div>;
      })}
      </div>
      {/* Display qualitative goals if both types exist */}
      {quantitativeGoals.length > 0 && userGoals.some(goal => !goal.isQuantitative) && <div className="mt-6 pt-4 border-t">
            <h4 className="font-medium mb-3">Qualitative Goals</h4>
            <div className="space-y-4">
              {userGoals.filter(goal => !goal.isQuantitative).map(goal => <div key={goal.id}>
                    <h5 className="text-sm font-medium">{goal.text}</h5>
                    {goal.relatedAchievements && <ul className="list-disc pl-5 mt-1">
                        {goal.relatedAchievements.map((achievement, idx) => <li key={idx} className="text-xs text-gray-600">
                            {achievement}
                          </li>)}
                      </ul>}
                  </div>)}
            </div>
          </div>}
    </div>;
};
export default ProgressGraph;