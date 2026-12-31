
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  RefreshCw,
  MoreHorizontal,
  Users,
} from "lucide-react";

type Identity = {
  id: number;
  name: string;
  email: string;
  provider: string;
  role: string;
  status: "Active" | "Inactive" | "Suspended";
  risk: "Critical" | "High" | "Medium" | "Low";
};

const identities: Identity[] = [
  { id: 1, name: "John Smith", email: "john.smith@company.com", provider: "Microsoft Entra ID", role: "Global Administrator", status: "Active", risk: "Critical" },
  { id: 2, name: "Sarah Johnson", email: "sarah.j@company.com", provider: "Okta", role: "Security Analyst", status: "Active", risk: "Low" },
  { id: 3, name: "Michael Brown", email: "michael.b@company.com", provider: "Microsoft Entra ID", role: "Developer", status: "Active", risk: "Medium" },
  { id: 4, name: "Emily Davis", email: "emily.d@company.com", provider: "Okta", role: "HR Manager", status: "Inactive", risk: "High" },
  { id: 5, name: "Robert Wilson", email: "robert.w@company.com", provider: "Microsoft Entra ID", role: "Cloud Engineer", status: "Active", risk: "High" },
  { id: 6, name: "Jessica Taylor", email: "jessica.t@company.com", provider: "Okta", role: "Finance Analyst", status: "Suspended", risk: "Medium" },
  { id: 7, name: "David Anderson", email: "david.a@company.com", provider: "Microsoft Entra ID", role: "System Administrator", status: "Active", risk: "Critical" },
  { id: 8, name: "Olivia Martin", email: "olivia.m@company.com", provider: "Okta", role: "Product Manager", status: "Active", risk: "Low" },
];

export default function IdentitiesPage() {
  const [search, setSearch] = useState("");
  const [provider, setProvider] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredIdentities = useMemo(() => {
    return identities.filter((identity) => {
      const matchesSearch =
        identity.name.toLowerCase().includes(search.toLowerCase()) ||
        identity.email.toLowerCase().includes(search.toLowerCase());

      const matchesProvider =
        provider === "All" || identity.provider === provider;

      const matchesStatus =
        status === "All" || identity.status === status;

      return matchesSearch && matchesProvider && matchesStatus;
    });
  }, [search, provider, status]);

  return (
    <div className="identities-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">IDENTITY GOVERNANCE</div>
          <h1>Identities</h1>
          <p>Discover, monitor and manage identities across connected providers.</p>
        </div>

        <button className="primary-button" type="button">
          <RefreshCw size={16} />
          Sync Identities
        </button>
      </div>

      <section className="identity-summary">
        <div className="identity-summary-card">
          <Users size={20} />
          <div><strong>8</strong><span>Total Identities</span></div>
        </div>
        <div className="identity-summary-card">
          <span className="summary-dot active-dot" />
          <div><strong>6</strong><span>Active</span></div>
        </div>
        <div className="identity-summary-card">
          <span className="summary-dot inactive-dot" />
          <div><strong>1</strong><span>Inactive</span></div>
        </div>
        <div className="identity-summary-card">
          <span className="summary-dot critical-dot" />
          <div><strong>2</strong><span>Critical Risk</span></div>
        </div>
      </section>

      <section className="panel identity-table-panel">
        <div className="identity-toolbar">
          <div>
            <h3>Identity Inventory</h3>
            <p>Showing {filteredIdentities.length} of {identities.length} identities</p>
          </div>

          <button className="secondary-button" type="button">
            <Download size={15} />
            Export
          </button>
        </div>

        <div className="identity-filters">
          <div className="identity-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or email..."
            />
          </div>

          <div className="filter-control">
            <Filter size={15} />
            <select value={provider} onChange={(event) => setProvider(event.target.value)}>
              <option value="All">All Providers</option>
              <option value="Microsoft Entra ID">Microsoft Entra ID</option>
              <option value="Okta">Okta</option>
            </select>
          </div>

          <select
            className="filter-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <div className="identity-table-wrapper">
          <table className="identity-table">
            <thead>
              <tr>
                <th>IDENTITY</th>
                <th>PROVIDER</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th>RISK LEVEL</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredIdentities.map((identity) => (
                <tr key={identity.id}>
                  <td>
                    <div className="identity-person">
                      <div className="identity-avatar">
                        {identity.name.split(" ").map((part) => part[0]).join("")}
                      </div>
                      <div>
                        <strong>{identity.name}</strong>
                        <span>{identity.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>{identity.provider}</td>
                  <td>{identity.role}</td>
                  <td>
                    <span className={`identity-status ${identity.status.toLowerCase()}`}>
                      {identity.status}
                    </span>
                  </td>
                  <td>
                    <span className={`identity-risk ${identity.risk.toLowerCase()}`}>
                      {identity.risk}
                    </span>
                  </td>
                  <td>
                    <button className="table-action" type="button" aria-label={`Actions for ${identity.name}`}>
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredIdentities.length === 0 && (
                <tr>
                  <td colSpan={6} className="empty-state">
                    No identities match your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
