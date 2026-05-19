import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import StepOne from './components/StepOne';
import StepTwo from './components/StepTwo';
import StepThree from './components/StepThree';
import StepFour from './components/StepFour';
import GoalScreen from './components/GoalScreen';
import ResultsScreen from './components/ResultsScreen';
export function App() {
  const [selectedTools, setSelectedTools] = useState({
    teams: true,
    github: true,
    outlook: true,
    calendar: true
  });
  const [selectedTracking, setSelectedTracking] = useState({
    meetings: true,
    commits: true,
    deliverables: true,
    projects: true
  });
  const [selectedReportType, setSelectedReportType] = useState({
    overall: false,
    resume: false,
    performance: true
  });
  const [selectedTimePeriod, setSelectedTimePeriod] = useState('sixMonths');
  const [userGoals, setUserGoals] = useState([{
    id: 1,
    text: 'Improve technical skills by 80%',
    isQuantitative: true,
    target: 80,
    current: 65
  }, {
    id: 2,
    text: 'Become a better team leader',
    isQuantitative: false,
    relatedAchievements: ['Led 4 cross-functional team meetings', 'Mentored 2 junior developers', 'Improved team velocity by 15%']
  }]);
  return <Router>
      <div className="flex flex-col w-full min-h-screen bg-gray-200">
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/step1" />} />
          <Route path="/step1" element={<StepOne selectedTools={selectedTools} setSelectedTools={setSelectedTools} />} />
          <Route path="/step2" element={<StepTwo selectedTracking={selectedTracking} setSelectedTracking={setSelectedTracking} />} />
          <Route path="/step3" element={<StepThree selectedReportType={selectedReportType} setSelectedReportType={setSelectedReportType} />} />
          <Route path="/step4" element={<StepFour selectedTimePeriod={selectedTimePeriod} setSelectedTimePeriod={setSelectedTimePeriod} />} />
          <Route path="/goals" element={<GoalScreen userGoals={userGoals} setUserGoals={setUserGoals} />} />
          <Route path="/results" element={<ResultsScreen selectedTools={selectedTools} selectedTracking={selectedTracking} selectedReportType={selectedReportType} selectedTimePeriod={selectedTimePeriod} userGoals={userGoals} />} />
        </Routes>
      </div>
    </Router>;
}