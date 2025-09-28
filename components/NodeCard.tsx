import React from 'react';
import { NewsIcon, PlacesIcon, EventsIcon, ServicesIcon } from './icons';

// Fix: Export NODE_WIDTH and NODE_HEIGHT for use in WorkflowDiagram.
export const NODE_WIDTH = 240;
export const NODE_HEIGHT = 100;

type View = 'news' | 'places' | 'events' | 'services';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const navItems = [
  { id: 'news', label: 'News', icon: <NewsIcon /> },
  { id: 'places', label: 'Historical Places', icon: <PlacesIcon /> },
  { id: 'events', label: 'Events', icon: <EventsIcon /> },
  { id: 'services', label: 'Services', icon: <ServicesIcon /> },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-gray-800 p-4 flex flex-col">
      <h1 className="text-2xl font-bold text-white mb-8">My Alex</h1>
      <nav className="flex flex-col space-y-2">
        {navItems.map(item => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={`flex items-center px-4 py-3 rounded-lg text-left text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-sky-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
