import React from 'react';
const Header = () => {
  return <header className="w-full bg-indigo-600 text-white p-4 flex items-center">
      <div className="flex items-center">
        <div className="mr-3 relative">
          <div className="text-yellow-300 text-2xl">🏆</div>
          <div className="absolute -top-1 -right-1 text-xs text-blue-300">
            ✨
          </div>
        </div>
        <h1 className="text-2xl font-semibold">Achievement Tracker</h1>
      </div>
    </header>;
};
export default Header;