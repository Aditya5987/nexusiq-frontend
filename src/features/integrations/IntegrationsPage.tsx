
import { useState } from "react";
import {
  Cloud,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  RefreshCw,
  Settings2,
  Plus,
} from "lucide-react";

type Integration = {
  id: string;
  name: string;
  category: string;
  description: string;
  status: "Connected" | "Pending" | "Disconnected";
  lastSync: string;
  accounts: string;
  icon: string;
  color: string;
};

const initialIntegrations: Integration[] = [
  {
    id: "entra",
    name: "Microsoft Entra ID",
    category: "Identity Provider",
    description: "Discover users, groups, roles and identity security risks.",
    status: "Connected",
    lastSync: "5 minutes ago",
    accounts: "1,240 identities",
    icon: "M",
    color: "blue",
  },
  {
    id: "okta",
    name: "Okta",
    category: "Identity Provider",
    description: "Monitor workforce identities and access permissions.",
    status: "Connected",
    lastSync: "12 minutes ago",
    accounts: "856 identities",
    icon: "O",
    color: "purple",
  },
  {
    id: "aws",
    name: "Amazon Web Services",
    category: "Cloud Provider",
    description: "Discover IAM users, roles and cloud permissions.",
    status: "Connected",
    lastSync: "20 minutes ago",
    accounts: "245 identities",
    icon: "A",
    color: "orange",
  },
  {
    id: "gcp",
    name: "Google Cloud",
    category: "Cloud Provider",
    description: "Monitor cloud IAM policies and service accounts.",
    status: "Pending",
    lastSync: "Not synchronized",
    accounts: "Not available",
    icon: "G",
    color: "green",
  },
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState(initialIntegrations);

  const toggleConnection = (id: string) => {
    setIntegrations((current) =>
      current.map((integration) => {
        if (integration.id !== id) return integration;

        const connected = integration.status === "Connected";

        return {
          ...integration,
          status: connected ? "Disconnected" : "Connected",
          lastSync: connected ? "Not synchronized" : "Awaiting first sync",
        };
      })
    );
  };

  const connectedCount = integrations.filter(
    (item) => item.status === "Connected"
  ).length;

  return (
    <div className="integrations-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">PLATFORM CONNECTIVITY</div>
          <h1>Integrations</h1>
          <p>Manage identity providers and cloud environments connected to NexusIQ.</p>
        </div>

        <button className="primary-button" type="button">
          <Plus size={17} />
          Add Integration
        </button>
      </div>

      <section className="integration-summary">
        <div className="integration-summary-card">
          <Cloud size={21} />
          <div>
            <strong>{integrations.length}</strong>
            <span>Total Integrations</span>
          </div>
        </div>

        <div className="integration-summary-card">
          <CheckCircle2 size={21} />
          <div>
            <strong>{connectedCount}</strong>
            <span>Connected</span>
          </div>
        </div>

        <div className="integration-summary-card">
          <Clock3 size={21} />
          <div>
            <strong>{integrations.length - connectedCount}</strong>
            <span>Not Connected</span>
          </div>
        </div>
      </section>

      <div className="integrations-section-heading">
        <div>
          <h2>Available Integrations</h2>
          <p>Identity and cloud providers configured in your workspace.</p>
        </div>
        <span>{connectedCount} of {integrations.length} connected</span>
      </div>

      <section className="integration-cards">
        {integrations.map((integration) => (
          <article className="integration-card" key={integration.id}>
            <div className="integration-card-top">
              <div className={`integration-provider-icon ${integration.color}`}>
                {integration.icon}
              </div>

              <span className={`integration-card-status ${integration.status.toLowerCase()}`}>
                <span />
                {integration.status}
              </span>
            </div>

            <div className="integration-card-info">
              <span className="integration-category">{integration.category}</span>
              <h3>{integration.name}</h3>
              <p>{integration.description}</p>
            </div>

            <div className="integration-card-metadata">
              <div>
                <span>Identities</span>
                <strong>{integration.accounts}</strong>
              </div>
              <div>
                <span>Last sync</span>
                <strong>{integration.lastSync}</strong>
              </div>
            </div>

            <div className="integration-card-actions">
              <button
                type="button"
                className="integration-config-button"
                onClick={() => toggleConnection(integration.id)}
              >
                <Settings2 size={15} />
                {integration.status === "Connected" ? "Disconnect" : "Connect"}
              </button>

              <button
                type="button"
                className="integration-sync-button"
                aria-label={`Refresh ${integration.name}`}
                title="Refresh integration status"
                onClick={() =>
                  setIntegrations((current) =>
                    current.map((item) =>
                      item.id === integration.id
                        ? { ...item, lastSync: "Refresh requested" }
                        : item
                    )
                  )
                }
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="integration-note">
        <ShieldCheck size={20} />
        <div>
          <strong>Secure integration management</strong>
          <p>
            Provider credentials and tokens will be managed securely through
            the NexusIQ backend and Azure Key Vault.
          </p>
        </div>
      </section>
    </div>
  );
}
