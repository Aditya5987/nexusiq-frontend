
import { useState } from "react";
import {
  Cloud,
  Plus,
  RefreshCw,
  Settings2,
  CheckCircle2,
  Clock3,
  Database,
} from "lucide-react";

type CloudAccount = {
  id: string;
  name: string;
  provider: string;
  accountId: string;
  region: string;
  status: "Connected" | "Pending" | "Disconnected";
  lastDiscovery: string;
  resources: string;
  icon: string;
  color: string;
};

const initialAccounts: CloudAccount[] = [
  {
    id: "azure-001",
    name: "NexusIQ Azure Subscription",
    provider: "Microsoft Azure",
    accountId: "Subscription: nexusiq-dev",
    region: "East US 2",
    status: "Connected",
    lastDiscovery: "10 minutes ago",
    resources: "128 resources",
    icon: "A",
    color: "blue",
  },
  {
    id: "aws-001",
    name: "NexusIQ AWS Account",
    provider: "Amazon Web Services",
    accountId: "Account: XXXX-XXXX-1234",
    region: "ap-south-1",
    status: "Connected",
    lastDiscovery: "25 minutes ago",
    resources: "94 resources",
    icon: "A",
    color: "orange",
  },
  {
    id: "gcp-001",
    name: "NexusIQ GCP Project",
    provider: "Google Cloud",
    accountId: "Project: nexusiq-dev",
    region: "Global",
    status: "Pending",
    lastDiscovery: "Not discovered",
    resources: "Not available",
    icon: "G",
    color: "green",
  },
];

export default function CloudAccountsPage() {
  const [accounts, setAccounts] = useState(initialAccounts);

  const connectedCount = accounts.filter(
    (account) => account.status === "Connected"
  ).length;

  const handleToggle = (id: string) => {
    setAccounts((current) =>
      current.map((account) => {
        if (account.id !== id) return account;

        const isConnected = account.status === "Connected";

        return {
          ...account,
          status: isConnected ? "Disconnected" : "Connected",
          lastDiscovery: isConnected ? "Not discovered" : "Awaiting discovery",
        };
      })
    );
  };

  const handleDiscovery = (id: string) => {
    setAccounts((current) =>
      current.map((account) =>
        account.id === id
          ? { ...account, lastDiscovery: "Discovery requested" }
          : account
      )
    );
  };

  return (
    <div className="cloud-accounts-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">MULTI-CLOUD GOVERNANCE</div>
          <h1>Cloud Accounts</h1>
          <p>
            Manage cloud accounts and monitor identity security across
            cloud environments.
          </p>
        </div>

        <button className="primary-button" type="button">
          <Plus size={17} />
          Add Cloud Account
        </button>
      </div>

      <section className="cloud-summary">
        <div className="cloud-summary-card">
          <Cloud size={21} />
          <div>
            <strong>{accounts.length}</strong>
            <span>Total Cloud Accounts</span>
          </div>
        </div>

        <div className="cloud-summary-card">
          <CheckCircle2 size={21} />
          <div>
            <strong>{connectedCount}</strong>
            <span>Connected Accounts</span>
          </div>
        </div>

        <div className="cloud-summary-card">
          <Database size={21} />
          <div>
            <strong>
              {accounts.reduce(
                (total, account) =>
                  total +
                  (Number.parseInt(account.resources, 10) || 0),
                0
              )}
            </strong>
            <span>Discovered Resources</span>
          </div>
        </div>
      </section>

      <div className="cloud-section-heading">
        <div>
          <h2>Cloud Environment Inventory</h2>
          <p>Connected and configured cloud provider accounts.</p>
        </div>
        <span>{connectedCount} of {accounts.length} connected</span>
      </div>

      <section className="cloud-account-list">
        {accounts.map((account) => (
          <article className="cloud-account-card" key={account.id}>
            <div className={`cloud-provider-icon ${account.color}`}>
              {account.icon}
            </div>

            <div className="cloud-account-details">
              <span className="cloud-provider-name">{account.provider}</span>
              <h3>{account.name}</h3>
              <p>{account.accountId}</p>
            </div>

            <div className="cloud-account-metadata">
              <div>
                <span>Region</span>
                <strong>{account.region}</strong>
              </div>
              <div>
                <span>Resources</span>
                <strong>{account.resources}</strong>
              </div>
              <div>
                <span>Last discovery</span>
                <strong>{account.lastDiscovery}</strong>
              </div>
            </div>

            <div className="cloud-account-actions">
              <span className={`cloud-status ${account.status.toLowerCase()}`}>
                <span />
                {account.status}
              </span>

              <button
                className="cloud-action-button"
                type="button"
                onClick={() => handleDiscovery(account.id)}
                title="Request discovery"
                aria-label={`Request discovery for ${account.name}`}
              >
                <RefreshCw size={16} />
              </button>

              <button
                className="cloud-action-button"
                type="button"
                onClick={() => handleToggle(account.id)}
                title="Toggle demo connection status"
                aria-label={`Toggle connection for ${account.name}`}
              >
                <Settings2 size={16} />
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="cloud-security-note">
        <Clock3 size={19} />
        <div>
          <strong>Cloud discovery and monitoring</strong>
          <p>
            Cloud asset discovery, IAM analysis and identity risk monitoring
            will be powered by the NexusIQ backend integrations.
          </p>
        </div>
      </section>
    </div>
  );
}
