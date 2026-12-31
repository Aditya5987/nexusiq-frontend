

import { useMemo, useState } from "react";
import {
  Search,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  MoreHorizontal,
} from "lucide-react";

type Severity = "Critical" | "High" | "Medium" | "Low";
type FindingStatus = "Open" | "In Progress" | "Resolved";

type Finding = {
  id: string;
  title: string;
  description: string;
  identity: string;
  provider: string;
  severity: Severity;
  status: FindingStatus;
  detected: string;
};

const initialFindings: Finding[] = [
  {
    id: "FND-001",
    title: "Privileged account without MFA",
    description: "Administrator account does not have multi-factor authentication enabled.",
    identity: "john.smith@company.com",
    provider: "Microsoft Entra ID",
    severity: "Critical",
    status: "Open",
    detected: "Today",
  },
  {
    id: "FND-002",
    title: "Inactive user with active access",
    description: "Inactive workforce identity still retains application permissions.",
    identity: "emily.d@company.com",
    provider: "Okta",
    severity: "High",
    status: "Open",
    detected: "Yesterday",
  },
  {
    id: "FND-003",
    title: "Excessive cloud permissions",
    description: "Cloud identity has permissions beyond its expected responsibilities.",
    identity: "service-account-prod",
    provider: "Amazon Web Services",
    severity: "High",
    status: "In Progress",
    detected: "Dec 29, 2026",
  },
  {
    id: "FND-004",
    title: "Unused privileged role",
    description: "A privileged role has not been used during the review period.",
    identity: "admin-backup@company.com",
    provider: "Microsoft Entra ID",
    severity: "Medium",
    status: "Open",
    detected: "Dec 28, 2026",
  },
  {
    id: "FND-005",
    title: "Service account credential exposure",
    description: "A service account requires credential rotation.",
    identity: "api-service@company.com",
    provider: "Okta",
    severity: "Critical",
    status: "In Progress",
    detected: "Dec 27, 2026",
  },
  {
    id: "FND-006",
    title: "Missing account owner",
    description: "An identity record does not have an assigned business owner.",
    identity: "cloud-automation",
    provider: "Amazon Web Services",
    severity: "Low",
    status: "Resolved",
    detected: "Dec 26, 2026",
  },
];

export default function FindingsPage() {
  const [findings, setFindings] = useState(initialFindings);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredFindings = useMemo(() => {
    return findings.filter((finding) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        finding.title.toLowerCase().includes(searchText) ||
        finding.identity.toLowerCase().includes(searchText) ||
        finding.id.toLowerCase().includes(searchText);

      const matchesSeverity =
        severity === "All" || finding.severity === severity;

      const matchesStatus =
        status === "All" || finding.status === status;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [findings, search, severity, status]);

  const updateStatus = (id: string, nextStatus: FindingStatus) => {
    setFindings((current) =>
      current.map((finding) =>
        finding.id === id ? { ...finding, status: nextStatus } : finding
      )
    );
  };

  const countBySeverity = (level: Severity) =>
    findings.filter((finding) => finding.severity === level).length;

  return (
    <div className="findings-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">IDENTITY RISK MANAGEMENT</div>
          <h1>Security Findings</h1>
          <p>Identify, prioritize and track identity security risks.</p>
        </div>

        <button className="primary-button" type="button">
          <ShieldAlert size={17} />
          Security Overview
        </button>
      </div>

      <section className="finding-summary">
        <div className="finding-summary-card">
          <ShieldAlert size={21} />
          <div>
            <strong>{findings.length}</strong>
            <span>Total Findings</span>
          </div>
        </div>

        <div className="finding-summary-card critical-summary">
          <AlertTriangle size={21} />
          <div>
            <strong>{countBySeverity("Critical")}</strong>
            <span>Critical</span>
          </div>
        </div>

        <div className="finding-summary-card high-summary">
          <AlertTriangle size={21} />
          <div>
            <strong>{countBySeverity("High")}</strong>
            <span>High Risk</span>
          </div>
        </div>

        <div className="finding-summary-card resolved-summary">
          <CheckCircle2 size={21} />
          <div>
            <strong>
              {findings.filter((item) => item.status === "Resolved").length}
            </strong>
            <span>Resolved</span>
          </div>
        </div>
      </section>

      <section className="panel findings-table-panel">
        <div className="identity-toolbar">
          <div>
            <h3>Finding Inventory</h3>
            <p>
              Showing {filteredFindings.length} of {findings.length} findings
            </p>
          </div>
        </div>

        <div className="identity-filters">
          <div className="identity-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search findings, identity or ID..."
            />
          </div>

          <select
            className="filter-select"
            value={severity}
            onChange={(event) => setSeverity(event.target.value)}
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            className="filter-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        <div className="identity-table-wrapper">
          <table className="identity-table findings-table">
            <thead>
              <tr>
                <th>FINDING</th>
                <th>AFFECTED IDENTITY</th>
                <th>PROVIDER</th>
                <th>SEVERITY</th>
                <th>STATUS</th>
                <th>DETECTED</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredFindings.map((finding) => (
                <tr key={finding.id}>
                  <td>
                    <div className="finding-table-title">
                      <strong>{finding.title}</strong>
                      <span>{finding.id}</span>
                    </div>
                  </td>
                  <td>{finding.identity}</td>
                  <td>{finding.provider}</td>
                  <td>
                    <span className={`identity-risk ${finding.severity.toLowerCase()}`}>
                      {finding.severity}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`finding-status ${finding.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {finding.status}
                    </span>
                  </td>
                  <td>{finding.detected}</td>
                  <td>
                    <select
                      className="finding-action-select"
                      aria-label={`Update status for ${finding.id}`}
                      value={finding.status}
                      onChange={(event) =>
                        updateStatus(finding.id, event.target.value as FindingStatus)
                      }
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                    <MoreHorizontal size={16} />
                  </td>
                </tr>
              ))}

              {filteredFindings.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty-state">
                    No findings match your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="findings-footnote">
        <Clock3 size={15} />
        <span>Finding records shown here are illustrative demo data.</span>
      </div>
    </div>
  );
}
