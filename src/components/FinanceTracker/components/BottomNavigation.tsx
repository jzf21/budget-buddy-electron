import React from 'react';
import { TabType } from '../types';

interface BottomNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex justify-around">
          <button
            onClick={() => onTabChange("overview")}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-all ${
              activeTab === "overview" ? "text-blue-300 bg-white/20" : "text-white/60 hover:text-white/80"
            }`}
          >
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            <span className="text-xs font-medium">Overview</span>
          </button>

          <button
            onClick={() => onTabChange("add")}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-all ${
              activeTab === "add" ? "text-blue-300 bg-white/20" : "text-white/60 hover:text-white/80"
            }`}
          >
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="text-xs font-medium">Add</span>
          </button>

          <button
            onClick={() => onTabChange("history")}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-all ${
              activeTab === "history" ? "text-blue-300 bg-white/20" : "text-white/60 hover:text-white/80"
            }`}
          >
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-xs font-medium">History</span>
          </button>
        {/*chat */}
            <button
            onClick={() => onTabChange("chat")}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-all ${
              activeTab === "chat" ? "text-blue-300 bg-white/20" : "text-white/60 hover:text-white/80"
            }`}
          >
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            <span className="text-xs font-medium">Chat</span>
          </button>
        </div>
      </div>
    </div>
  );
};
