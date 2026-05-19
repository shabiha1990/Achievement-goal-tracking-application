import React from 'react';
const AchievementCard = ({
  title,
  description
}) => {
  return <div className="bg-white rounded-lg p-5 shadow-sm">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>;
};
export default AchievementCard;