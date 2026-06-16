import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeSelector from './ThemeSelector.jsx';

const Navbar = ({ taskCount = 0 }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const avatarUrl = user?.avatar ? `http://localhost:5000/${user.avatar}` : null;

  return (
    <div className="navbar bg-base-100 border-b border-base-200 px-4">
      <div className="flex-1">
        <span className="text-xl font-semibold">To-Do App</span>
      </div>

      <div className="flex items-center gap-2">
        {isAuthenticated && (
          <div className="indicator">
            <span className="indicator-item badge badge-primary badge-sm">{taskCount}</span>
            <span className="text-xl px-2" title="Nombre de tâches">📋</span>
          </div>
        )}

        <ThemeSelector />

        {isAuthenticated && (
          <div className="dropdown dropdown-end">
            <button
              type="button"
              className="btn btn-ghost btn-circle avatar"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {avatarUrl ? (
                <div className="w-9 rounded-full">
                  <img src={avatarUrl} alt={user?.name} />
                </div>
              ) : (
                <div className="bg-neutral text-neutral-content rounded-full w-9 flex items-center justify-center">
                  {user?.name?.charAt(0).toUpperCase() || '?'}
                </div>
              )}
            </button>
            {menuOpen && (
              <ul className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-56 z-50">
                <li className="px-3 py-2">
                  <div className="flex flex-col items-start">
                    <span className="font-bold">COMPTE</span>
                    <span className="text-sm">{user?.name}</span>
                    <span className="text-xs opacity-70">{user?.email}</span>
                  </div>
                </li>
                <li>
                  <a>Paramètres</a>
                </li>
                <li>
                  <button type="button" onClick={handleLogout}>
                    Déconnexion
                  </button>
                </li>
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
