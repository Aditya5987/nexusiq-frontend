

import {
  Users,
  ShieldAlert,
  Plug,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Activity,
} from "lucide-react";

const metrics = [
  {
    title: "Total Identities",
    value: "2,481",
    change: "+12.8%",
    description: "vs. last month",
    icon: Users,
    color: "blue",
  },
  {
    title: "Security Findings",
    value: "37",
    change: "-8.4%",
    description: "vs. last month",
    icon: ShieldAlert,
    color: "red",
  },
  {
    title: "Connected Integrations",
    value: "4",
    change: "+2",
    description: "this month",
    icon: Plug,
    color: "purple",
  },
  {
    title: "Security Posture",
    value: "92%",
    change: "+3.2%",
    description: "vs. last month",
    icon: ShieldCheck,
    color: "green",
  },
];

const integrations = [
  { name: "Microsoft Entra ID", type: "Identity Provider", status: "Connected", users: "1,240" },
  { name: "Okta", type: "Identity Provider", status: "Connected", users: "856" },
  { name: "Amazon Web Services", type: "Cloud Provider", status: "Connected", users: "245" },
  { name: "Google Cloud", type: "Cloud Provider", status: "Pending", users: "140" },
];

const findings = [
  { title: "Privileged account without MFA", identity: "admin@company.com", severity: "Critical" },
  { title: "Inactive user with active access", identity: "user@company.com", severity: "High" },
  { title: "Excessive cloud permissions", identity: "service-account-prod", severity: "Medium" },
];

export default function DashboardPage() {
  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <div className="eyebrow">SECURITY OVERVIEW</div>
          <h1>Dashboard</h1>
          <p>Monitor your identity security posture across connected environments.</p>
        </div>

        <button className="primary-button">
          <Activity size={17} />
          View Security Report
        </button>
      </div>

      <section className="metrics-grid">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article className="metric-card" key={metric.title}>
              <div className="metric-top">
                <span>{metric.title}</span>
                <div className={`metric-icon ${metric.color}`}>
                  <Icon size={20} />
                </div>
              </div>

              <h2>{metric.value}</h2>

              <div className="metric-footer">
                <span className="metric-change">
                  {metric.change}
                  <ArrowUpRight size={14} />
                </span>
                <span>{metric.description}</span>
              </div>
            </article>
          );
        })}
      </section>

      <section className="dashboard-grid">
        <article className="panel integrations-panel">
          <div className="panel-heading">
            <div>
              <h3>Connected Integrations</h3>
              <p>Identity and cloud environments</p>
            </div>
            <button className="text-button">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="integration-list">
            {integrations.map((integration) => (
              <div className="integration-row" key={integration.name}>
                <div className="integration-logo">
                  {integration.name.charAt(0)}
                </div>

                <div className="integration-details">
                  <strong>{integration.name}</strong>
                  <span>{integration.type}</span>
                </div>

                <span className={`status-badge ${integration.status.toLowerCase()}`}>
                  <span />
                  {integration.status}
                </span>

                <span className="integration-users">{integration.users}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel findings-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Security Findings</h3>
              <p>Issues requiring attention</p>
            </div>
            <button className="text-button">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="findings-list">
            {findings.map((finding) => (
              <div className="finding-row" key={finding.title}>
                <div className={`severity-indicator ${finding.severity.toLowerCase()}`} />
                <div className="finding-details">
                  <strong>{finding.title}</strong>
                  <span>{finding.identity}</span>
                </div>
                <span className={`severity-badge ${finding.severity.toLowerCase()}`}>
                  {finding.severity}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
