import React, { useEffect, useState } from 'react';

export const THEMES = [
  'light', 'dark', 'cupcake', 'bumblebee', 'emerald', 'corporate',
  'synthwave', 'retro', 'cyberpunk', 'valentine', 'halloween', 'garden',
  'forest', 'aqua', 'lofi', 'pastel', 'fantasy', 'wireframe', 'black',
  'luxury', 'dracula', 'cmyk', 'autumn', 'business', 'acid', 'lemonade',
  'night', 'coffee', 'winter', 'dim', 'nord', 'sunset',
];

const ThemeSelector = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="dropdown dropdown-end">
      <button
        type="button"
        tabIndex={0}
        className="btn btn-ghost btn-circle"
        onClick={() => setOpen((o) => !o)}
        aria-label="Changer de thème"
      >
        {theme === 'dark' ? '🌙' : '☀️'}
      </button>
      {open && (
        <ul className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-48 max-h-72 overflow-y-auto z-50">
          <li className="menu-title">
            <span>Thèmes</span>
          </li>
          {THEMES.map((t) => (
            <li key={t}>
              <button
                type="button"
                className={t === theme ? 'active' : ''}
                onClick={() => {
                  setTheme(t);
                  setOpen(false);
                }}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ThemeSelector;
