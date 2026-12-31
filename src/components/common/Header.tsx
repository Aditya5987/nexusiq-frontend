

import { Bell, Search, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="top-header">
      <div className="header-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search identities, integrations, findings..."
        />
        <span className="search-shortcut">Ctrl K</span>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="icon-button"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-indicator" />
        </button>

        <div className="header-divider" />

        <button type="button" className="profile-button">
          <div className="profile-avatar">A</div>

          <div className="profile-info">
            <strong>Administrator</strong>
            <span>Platform Admin</span>
          </div>

          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}
