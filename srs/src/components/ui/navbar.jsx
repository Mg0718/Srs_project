import React, { useState } from 'react';
import { Home, Briefcase, Users, Calendar, FileText, CheckSquare, BarChart3, LogOut, FilePlus } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const DockItemComponent = ({ item, isActive, isHovered, onHover }) => {
  return (
    <div
      className="relative group"
      onMouseEnter={() => onHover(item.id)}
      onMouseLeave={() => onHover(null)}
    >
      <Link
        to={item.path}
        className={`
          relative flex items-center justify-center
          w-11 h-11 rounded-lg
          bg-transparent
          border border-transparent
          transition-all duration-300 ease-out
          cursor-pointer
          shadow-none
          ${isActive 
            ? 'scale-105' 
            : ''
          }
          ${isHovered 
            ? 'scale-110 -translate-y-1' 
            : 'hover:scale-105 hover:-translate-y-0.5'
          }
        `}
        style={{
          boxShadow: isHovered || isActive
            ? '0 4px 24px 0 rgba(255,255,255,0.08)'
            : undefined,
          transitionProperty: 'box-shadow, transform, background, border-color'
        }}
      >
        <div className={`
          text-white transition-all duration-300
          ${isHovered || isActive ? 'scale-105 drop-shadow-[0_1px_4px_rgba(255,255,255,0.10)]' : ''}
        `}>
          {item.icon}
        </div>
      </Link>
      
      {/* Tooltip */}
      <div className={`
        absolute -bottom-10 left-1/2 transform -translate-x-1/2
        px-2.5 py-1 rounded-md
        bg-black/70 backdrop-blur
        text-white text-xs font-normal
        border border-white/5
        transition-all duration-200
        pointer-events-none
        whitespace-nowrap
        ${isHovered 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 -translate-y-1'
        }
        shadow-sm
        z-50
      `}>
        {item.label}
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2">
          <div className="w-2 h-2 bg-black/70 -rotate-45 border-l border-t border-white/5"></div>
        </div>
      </div>
    </div>
  );
};

const LogoutButton = ({ isHovered, onHover, onClick }) => {
  return (
    <div
      className="relative group"
      onMouseEnter={() => onHover('logout')}
      onMouseLeave={() => onHover(null)}
    >
      <button
        onClick={onClick}
        className={`
          relative flex items-center justify-center
          w-11 h-11 rounded-lg
          bg-transparent
          border border-transparent
          transition-all duration-300 ease-out
          cursor-pointer
          shadow-none
          ${isHovered 
            ? 'scale-110 -translate-y-1' 
            : 'hover:scale-105 hover:-translate-y-0.5'
          }
        `}
      >
        <LogOut size={20} className={`
          text-red-400 transition-all duration-300
          ${isHovered ? 'scale-105' : ''}
        `} />
      </button>
      
      {/* Tooltip */}
      <div className={`
        absolute -bottom-10 left-1/2 transform -translate-x-1/2
        px-2.5 py-1 rounded-md
        bg-black/70 backdrop-blur
        text-white text-xs font-normal
        border border-white/5
        transition-all duration-200
        pointer-events-none
        whitespace-nowrap
        ${isHovered 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 -translate-y-1'
        }
        shadow-sm
        z-50
      `}>
        Logout
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2">
          <div className="w-2 h-2 bg-black/70 -rotate-45 border-l border-t border-white/5"></div>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const allNavItems = [
    { id: 'dashboard', path: '/dashboard', icon: <Home size={20} />, label: 'Dashboard', roles: ['admin', 'recruiter'] },
    { id: 'jobs', path: '/jobs', icon: <Briefcase size={20} />, label: 'Jobs', roles: ['admin', 'recruiter', 'applicant'] },
    { id: 'applications', path: '/applications', icon: <Users size={20} />, label: 'Applications', roles: ['admin', 'recruiter'] },
    { id: 'interviews', path: '/interviews', icon: <Calendar size={20} />, label: 'Interviews', roles: ['admin', 'recruiter', 'applicant'] },
    { id: 'status', path: '/status', icon: <CheckSquare size={20} />, label: 'Status', roles: ['admin', 'recruiter', 'applicant'] },
    { id: 'reports', path: '/reports', icon: <BarChart3 size={20} />, label: 'Reports', roles: ['admin'] },
    { id: 'post-job', path: '/post-job', icon: <FilePlus size={20} />, label: 'Post Job', roles: ['admin'] },
  ];

  const isAuthed = Boolean(user);
  const visibleNavItems = allNavItems.filter(item => item.roles.includes(user?.role));
  const homePath = user ? (user.role === 'applicant' ? '/jobs' : '/dashboard') : '/';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-full bg-transparent backdrop-blur-none border-b border-transparent sticky top-0 z-50">
      <div className="w-full px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <Link to={homePath} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-transparent border border-transparent flex items-center justify-center">
              <Briefcase size={20} className="text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-white font-semibold text-lg leading-none">Hiring System</h1>
              <p className="text-white/50 text-xs mt-0.5">{user?.department || 'Dashboard'}</p>
            </div>
          </Link>

          {/* Navigation Dock */}
          {isAuthed && (
            <div className={`
              flex items-center gap-3 px-6 py-2
              rounded-2xl
              bg-transparent backdrop-blur-none
              border border-transparent
              shadow-none
              transition-all duration-500 ease-out
              ${hoveredItem ? 'scale-105' : ''}
            `}>
              {visibleNavItems.map((item) => (
                <DockItemComponent
                  key={item.id}
                  item={item}
                  isActive={location.pathname === item.path || location.pathname.startsWith(`${item.path}/`)}
                  isHovered={hoveredItem === item.id}
                  onHover={setHoveredItem}
                />
              ))}
              
              {/* Divider */}
              <div className="w-px h-8 bg-white/10 mx-1"></div>
              
              {/* Logout Button */}
              <LogoutButton
                isHovered={hoveredItem === 'logout'}
                onHover={setHoveredItem}
                onClick={handleLogout}
              />
            </div>
          )}

          {/* User Info */}
          {isAuthed && (
            <div className="hidden md:flex items-center gap-3">
              <div className="text-right">
                <p className="text-white font-medium text-sm leading-none">{user?.name}</p>
                <p className="text-white/50 text-xs mt-0.5 capitalize">{user?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0)}
              </div>
            </div>
          )}

          {/* Guest Actions */}
          {!isAuthed && (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg bg-white text-black font-medium hover:bg-gray-100 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
