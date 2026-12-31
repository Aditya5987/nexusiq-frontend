

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Plug,
  ShieldAlert,
  Workflow,
  Bot,
  Cloud,
  Settings,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Identities", path: "/identities", icon: Users },
  { label: "Integrations", path: "/integrations", icon: Plug },
  { label: "Security Findings", path: "/findings", icon: ShieldAlert },
  { label: "MCP Workspace", path: "/mcp", icon: Workflow },
  { label: "AI Assistant", path: "/ai-agent", icon: Bot },
  { label: "Cloud Accounts", path: "/cloud-accounts", icon: Cloud },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h2>NexusIQ</h2>
          <span>Identity Security Platform</span>
        </div>
      </div>

      <div className="sidebar-section-label">WORKSPACE</div>

      <nav className="sidebar-navigation">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <div className="sidebar-version">
          <span className="status-dot" />
          NexusIQ Platform
          <small>v1.0.0</small>
        </div>
      </div>
    </aside>
  );
}
