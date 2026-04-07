import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, Navigation, MessageCircle } from 'lucide-react';

export default function BottomNav() {
  return (
    <nav className="bottom-nav glass">
      <NavLink 
        to="/" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        end
      >
        <LayoutDashboard strokeWidth={2.5} />
        <span>Dashboard</span>
      </NavLink>
      <NavLink 
        to="/gps" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <Navigation strokeWidth={2.5} />
        <span>Drive</span>
      </NavLink>
      <NavLink 
        to="/heatmap" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <Map strokeWidth={2.5} />
        <span>Heatmap</span>
      </NavLink>
      <NavLink 
        to="/messages" 
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
      >
        <MessageCircle strokeWidth={2.5} />
        <span>Messages</span>
      </NavLink>
    </nav>
  );
}
