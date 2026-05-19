import React from 'react';
import { useNavigate } from 'react-router-dom';
import AchievementCard from './AchievementCard';
import ProgressGraph from './ProgressGraph';
const ResultsScreen = ({
  selectedTools,
  selectedTracking,
  selectedReportType,
  selectedTimePeriod,
  userGoals
}) => {
  const navigate = useNavigate();
  // Generate achievements based on user selections and goals
  const generateAchievements = () => {
    const achievements = [];
    // If user selected Teams and meetings
    if (selectedTools.teams && selectedTracking.meetings) {
      achievements.push({
        title: 'Meeting Leadership Excellence',
        description: selectedTimePeriod === 'week' ? 'Led 4 cross-functional meetings with 100% attendance rate this week.' : selectedTimePeriod === 'month' ? 'Organized and facilitated 18 productive team meetings with clear action items.' : selectedTimePeriod === 'sixMonths' ? 'Coordinated cross-functional team of 15 stakeholders across 4 departments for Q3 planning.' : 'Led 75+ strategic planning meetings with executives and stakeholders throughout the year.'
      });
    }
    // If user selected Github and commits
    if (selectedTools.github && selectedTracking.commits) {
      achievements.push({
        title: 'Code Contribution Impact',
        description: selectedTimePeriod === 'week' ? 'Submitted 7 pull requests with 98% code approval rate.' : selectedTimePeriod === 'month' ? 'Resolved 12 critical bugs and improved application performance by 15%.' : selectedTimePeriod === 'sixMonths' ? 'Identified and resolved critical security issue affecting 10,000+ users.' : 'Contributed 250+ commits to the core product, focusing on performance and security.'
      });
    }
    // If user selected Outlook
    if (selectedTools.outlook) {
      achievements.push({
        title: 'Client Communication Excellence',
        description: selectedTimePeriod === 'week' ? 'Maintained 100% response rate to client inquiries within 24 hours.' : selectedTimePeriod === 'month' ? 'Drafted comprehensive project proposals for 3 potential enterprise clients.' : selectedTimePeriod === 'sixMonths' ? 'Successfully onboarded 3 enterprise clients with 100% satisfaction rating.' : 'Managed communication with 25+ clients, maintaining an average satisfaction score of 4.8/5.'
      });
    }
    // If user selected Calendar and projects
    if (selectedTools.calendar && selectedTracking.projects) {
      achievements.push({
        title: 'Project Management Success',
        description: selectedTimePeriod === 'week' ? 'Completed sprint planning and delivered all committed stories on time.' : selectedTimePeriod === 'month' ? 'Successfully launched the mobile app redesign project ahead of schedule.' : selectedTimePeriod === 'sixMonths' ? 'Led the implementation of a new CRM system, resulting in 30% efficiency improvement.' : 'Managed 5 major projects with a combined budget of $1.2M, all delivered on time and within budget.'
      });
    }
    // If user selected deliverables
    if (selectedTracking.deliverables) {
      achievements.push({
        title: 'Deliverable Quality & Efficiency',
        description: selectedTimePeriod === 'week' ? 'Completed the quarterly report 2 days ahead of deadline with comprehensive insights.' : selectedTimePeriod === 'month' ? 'Delivered 15 high-quality assets with zero revision requests.' : selectedTimePeriod === 'sixMonths' ? 'Improved documentation process, reducing review cycles by 40%.' : 'Consistently exceeded quality metrics on all deliverables with 95% first-pass approval rate.'
      });
    }
    // Add achievements related to qualitative goals
    userGoals.filter(goal => !goal.isQuantitative).forEach(goal => {
      if (goal.relatedAchievements && goal.relatedAchievements.length > 0) {
        // Create an achievement card based on the goal
        const title = `Progress: ${goal.text}`;
        const description = goal.relatedAchievements.join('. ') + '.';
        achievements.push({
          title,
          description
        });
      }
    });
    return achievements;
  };
  const achievements = generateAchievements();
  // Get time period in readable format
  const getTimePeriodText = () => {
    switch (selectedTimePeriod) {
      case 'week':
        return 'past week';
      case 'month':
        return 'past month';
      case 'sixMonths':
        return 'last 6 months';
      case 'year':
        return 'past year';
      default:
        return 'selected time period';
    }
  };
  // Get report type in readable format
  const getReportTypeText = () => {
    if (selectedReportType.overall) return 'activity summary';
    if (selectedReportType.resume) return 'resume';
    if (selectedReportType.performance) return 'performance review';
    return 'report';
  };
  return <div className="flex flex-col flex-1 p-6">
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <h2 className="text-xl font-semibold">Great job, Alex! </h2>
          <span className="text-yellow-500 ml-1">⭐</span>
        </div>
        <p className="text-gray-700">
          Here's a summary of your achievements in the{' '}
          <span className="text-indigo-600 font-medium">
            {getTimePeriodText()}
          </span>{' '}
          for your {getReportTypeText()}.
        </p>
      </div>
      {userGoals.length > 0 && <ProgressGraph userGoals={userGoals} />}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {achievements.map((achievement, index) => <AchievementCard key={index} title={achievement.title} description={achievement.description} />)}
      </div>
      <div className="mt-6 flex justify-between">
        <button className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 transition-colors" onClick={() => navigate('/goals')}>
          &lt; Back
        </button>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors" onClick={() => navigate('/')}>
          Start Over
        </button>
      </div>
    </div>;
};
export default ResultsScreen;