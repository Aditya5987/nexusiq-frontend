
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  RefreshCw,
  Users,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import {
  getIdentities,
  createIdentity,
  updateIdentity,
  deleteIdentity,
  type Identity,
  type CreateIdentityInput,
  type UpdateIdentityInput,
} from "../../services/identityApi";

const emptyForm: CreateIdentityInput = {
  id: "",
  provider: "entra",
  tenantId: "",
  displayName: "",
  email: "",
  status: "active",
  riskLevel: "low",
};

export default function IdentitiesPage() {
  const [identities, setIdentities] = useState<Identity[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [provider, setProvider] = useState("All");
  const [status, setStatus] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingIdentity, setEditingIdentity] = useState<Identity | null>(null);
  const [form, setForm] = useState<CreateIdentityInput>(emptyForm);
  const [formError, setFormError] = useState("");

  const [deletingIdentity, setDeletingIdentity] = useState<Identity | null>(
    null
  );

  async function loadIdentities() {
    try {
      setLoading(true);
      setError(null);

      const data = await getIdentities();
      setIdentities(data);
    } catch (error) {
      console.error("Failed to load identities:", error);
      setError("Unable to load identities from the server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadIdentities();
  }, []);

  const filteredIdentities = useMemo(() => {
    return identities.filter((identity) => {
      const matchesSearch =
        identity.displayName.toLowerCase().includes(search.toLowerCase()) ||
        identity.email.toLowerCase().includes(search.toLowerCase());

      const matchesProvider =
        provider === "All" || identity.provider === provider;

      const matchesStatus =
        status === "All" || identity.status === status;

      return matchesSearch && matchesProvider && matchesStatus;
    });
  }, [identities, search, provider, status]);

  const activeCount = identities.filter(
    (identity) => identity.status === "active"
  ).length;

  const inactiveCount = identities.filter(
    (identity) => identity.status === "disabled"
  ).length;

  const criticalCount = identities.filter(
    (identity) => identity.riskLevel === "critical"
  ).length;

  const formatProvider = (value: Identity["provider"]) =>
    value === "entra" ? "Microsoft Entra ID" : "Okta";

  const formatStatus = (value: Identity["status"]) =>
    value === "active" ? "Active" : "Disabled";

  const formatRisk = (value: Identity["riskLevel"]) =>
    value.charAt(0).toUpperCase() + value.slice(1);

  function openAddModal() {
    setEditingIdentity(null);
    setForm(emptyForm);
    setFormError("");
    setModalOpen(true);
  }

  function openEditModal(identity: Identity) {
    setEditingIdentity(identity);

    setForm({
      id: identity.id,
      provider: identity.provider,
      tenantId: identity.tenantId,
      displayName: identity.displayName,
      email: identity.email,
      status: identity.status,
      riskLevel: identity.riskLevel,
    });

    setFormError("");
    setModalOpen(true);
  }

  async function handleSaveIdentity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    try {
      setSaving(true);

      if (editingIdentity) {
        const updates: UpdateIdentityInput = {
          displayName: form.displayName.trim(),
          email: form.email.trim(),
          status: form.status,
          riskLevel: form.riskLevel,
        };

        await updateIdentity(
          editingIdentity.provider,
          editingIdentity.id,
          updates
        );
      } else {
        await createIdentity({
          ...form,
          id: form.id.trim(),
          tenantId: form.tenantId.trim(),
          displayName: form.displayName.trim(),
          email: form.email.trim(),
        });
      }

      setModalOpen(false);
      await loadIdentities();
    } catch (error: unknown) {
      console.error("Failed to save identity:", error);

      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to save identity. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteIdentity() {
    if (!deletingIdentity) return;

    try {
      setSaving(true);
      setError(null);

      await deleteIdentity(
        deletingIdentity.provider,
        deletingIdentity.id
      );

      setDeletingIdentity(null);
      await loadIdentities();
    } catch (error) {
      console.error("Failed to delete identity:", error);
      setError("Unable to delete identity. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function updateForm<K extends keyof CreateIdentityInput>(
    field: K,
    value: CreateIdentityInput[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  return (
    <div className="identities-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">IDENTITY GOVERNANCE</div>
          <h1>Identities</h1>
          <p>
            Discover, monitor and manage identities across connected providers.
          </p>
        </div>

        <div className="identity-heading-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={loadIdentities}
            disabled={loading}
          >
            <RefreshCw size={16} />
            {loading ? "Syncing..." : "Sync Identities"}
          </button>

          <button
            className="primary-button"
            type="button"
            onClick={openAddModal}
          >
            <Plus size={16} />
            Add Identity
          </button>
        </div>
      </div>

      <section className="identity-summary">
        <div className="identity-summary-card">
          <Users size={20} />
          <div>
            <strong>{identities.length}</strong>
            <span>Total Identities</span>
          </div>
        </div>

        <div className="identity-summary-card">
          <span className="summary-dot active-dot" />
          <div>
            <strong>{activeCount}</strong>
            <span>Active</span>
          </div>
        </div>

        <div className="identity-summary-card">
          <span className="summary-dot inactive-dot" />
          <div>
            <strong>{inactiveCount}</strong>
            <span>Disabled</span>
          </div>
        </div>

        <div className="identity-summary-card">
          <span className="summary-dot critical-dot" />
          <div>
            <strong>{criticalCount}</strong>
            <span>Critical Risk</span>
          </div>
        </div>
      </section>

      <section className="panel identity-table-panel">
        <div className="identity-toolbar">
          <div>
            <h3>Identity Inventory</h3>
            <p>
              Showing {filteredIdentities.length} of {identities.length} identities
            </p>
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
            <select
              value={provider}
              onChange={(event) => setProvider(event.target.value)}
            >
              <option value="All">All Providers</option>
              <option value="entra">Microsoft Entra ID</option>
              <option value="okta">Okta</option>
            </select>
          </div>

          <select
            className="filter-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="active">Active</option>
            <option value="disabled">Disabled</option>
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
              {loading && (
                <tr>
                  <td colSpan={6} className="empty-state">
                    Loading identities...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td colSpan={6} className="empty-state">
                    {error}
                  </td>
                </tr>
              )}

              {!loading &&
                !error &&
                filteredIdentities.map((identity) => (
                  <tr key={`${identity.provider}-${identity.id}`}>
                    <td>
                      <div className="identity-person">
                        <div className="identity-avatar">
                          {identity.displayName
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </div>

                        <div>
                          <strong>{identity.displayName}</strong>
                          <span>{identity.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{formatProvider(identity.provider)}</td>
                    <td>—</td>

                    <td>
                      <span
                        className={`identity-status ${
                          identity.status === "active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {formatStatus(identity.status)}
                      </span>
                    </td>

                    <td>
                      <span className={`identity-risk ${identity.riskLevel}`}>
                        {formatRisk(identity.riskLevel)}
                      </span>
                    </td>

                    <td>
                      <div className="identity-action-buttons">
                        <button
                          type="button"
                          onClick={() => openEditModal(identity)}
                          aria-label={`Edit ${identity.displayName}`}
                        >
                          <Pencil size={13} />
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-action"
                          onClick={() => setDeletingIdentity(identity)}
                          aria-label={`Delete ${identity.displayName}`}
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && !error && filteredIdentities.length === 0 && (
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

      {modalOpen && (
        <div className="identity-modal-overlay">
          <div className="identity-modal">
            <div className="identity-modal-header">
              <h2>
                {editingIdentity ? "Edit Identity" : "Add Identity"}
              </h2>

              <button
                className="identity-modal-close"
                type="button"
                onClick={() => setModalOpen(false)}
                disabled={saving}
                aria-label="Close modal"
              >
                <X size={17} />
              </button>
            </div>

            <form className="identity-form" onSubmit={handleSaveIdentity}>
              {!editingIdentity && (
                <>
                  <div className="identity-form-group">
                    <label htmlFor="identity-id">Identity ID</label>
                    <input
                      id="identity-id"
                      value={form.id}
                      onChange={(event) => updateForm("id", event.target.value)}
                      placeholder="e.g. user-1003"
                      required
                    />
                  </div>

                  <div className="identity-form-group">
                    <label htmlFor="identity-provider">Provider</label>
                    <select
                      id="identity-provider"
                      value={form.provider}
                      onChange={(event) =>
                        updateForm(
                          "provider",
                          event.target.value as Identity["provider"]
                        )
                      }
                    >
                      <option value="entra">Microsoft Entra ID</option>
                      <option value="okta">Okta</option>
                    </select>
                  </div>

                  <div className="identity-form-group">
                    <label htmlFor="identity-tenant">Tenant ID</label>
                    <input
                      id="identity-tenant"
                      value={form.tenantId}
                      onChange={(event) =>
                        updateForm("tenantId", event.target.value)
                      }
                      placeholder="Enter tenant ID"
                      required
                    />
                  </div>
                </>
              )}

              <div className="identity-form-group">
                <label htmlFor="identity-name">Display Name</label>
                <input
                  id="identity-name"
                  value={form.displayName}
                  onChange={(event) =>
                    updateForm("displayName", event.target.value)
                  }
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="identity-form-group">
                <label htmlFor="identity-email">Email</label>
                <input
                  id="identity-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateForm("email", event.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="identity-form-group">
                <label htmlFor="identity-status">Status</label>
                <select
                  id="identity-status"
                  value={form.status}
                  onChange={(event) =>
                    updateForm(
                      "status",
                      event.target.value as Identity["status"]
                    )
                  }
                >
                  <option value="active">Active</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              <div className="identity-form-group">
                <label htmlFor="identity-risk">Risk Level</label>
                <select
                  id="identity-risk"
                  value={form.riskLevel}
                  onChange={(event) =>
                    updateForm(
                      "riskLevel",
                      event.target.value as Identity["riskLevel"]
                    )
                  }
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              {formError && (
                <div className="identity-form-error">{formError}</div>
              )}

              <div className="identity-form-actions">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  className="primary-button"
                  type="submit"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingIdentity
                      ? "Update Identity"
                      : "Create Identity"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deletingIdentity && (
        <div className="identity-modal-overlay">
          <div className="identity-modal">
            <div className="identity-modal-header">
              <h2>Delete Identity</h2>
              <button
                className="identity-modal-close"
                type="button"
                onClick={() => setDeletingIdentity(null)}
                disabled={saving}
                aria-label="Close confirmation"
              >
                <X size={17} />
              </button>
            </div>

            <p>
              Are you sure you want to delete{" "}
              <strong>{deletingIdentity.displayName}</strong>?
              This action cannot be undone.
            </p>

            <div className="identity-form-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={() => setDeletingIdentity(null)}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                className="primary-button"
                type="button"
                onClick={handleDeleteIdentity}
                disabled={saving}
              >
                {saving ? "Deleting..." : "Delete Identity"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
