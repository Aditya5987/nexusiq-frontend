import { useEffect, useState } from "react";

import {
  Cloud,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  RefreshCw,
  Settings2,
  Plus,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  getIntegrations,
  createIntegration,
  updateIntegration,
  deleteIntegration,
  type Integration,
  type CreateIntegrationInput,
  type UpdateIntegrationInput,
} from "../../services/integrationApi";

const providerDetails = {
  entra: {
    category: "Identity Provider",
    description: "Discover users, groups, roles and identity security risks.",
    icon: "M",
    color: "blue",
  },
  okta: {
    category: "Identity Provider",
    description: "Monitor workforce identities and access permissions.",
    icon: "O",
    color: "purple",
  },
};

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingIntegration, setEditingIntegration] =
    useState<Integration | null>(null);
  const [deletingIntegration, setDeletingIntegration] =
    useState<Integration | null>(null);

  const [form, setForm] = useState<CreateIntegrationInput>({
    id: "",
    provider: "entra",
    tenantId: "",
    displayName: "",
    status: "disconnected",
  });

  async function loadIntegrations() {
    try {
      setLoading(true);
      setError(null);

      const data = await getIntegrations();
      setIntegrations(data);
    } catch (error) {
      console.error("Failed to load integrations:", error);
      setError("Unable to load integrations from the server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadIntegrations();
  }, []);


  function openAddModal() {
    setEditingIntegration(null);
    setDeletingIntegration(null);

    setForm({
        id: "",
        provider: "entra",
        tenantId: "",
        displayName: "",
        status: "disconnected",
    });

    setFormError("");
    setModalOpen(true);
}

//   function openAddModal() {
//     setForm({
//       id: "",
//       provider: "entra",
//       tenantId: "",
//       displayName: "",
//       status: "disconnected",
//     });

//     setFormError("");
//     setModalOpen(true);
//   }

//   function openEditModal(integration: Integration) {
//     setEditingIntegration(integration);

//     setForm({
//       id: integration.id,
//       provider: integration.provider,
//       tenantId: integration.tenantId,
//       displayName: integration.displayName,
//       status: integration.status,
//     });

//     setFormError("");
//     setModalOpen(true);
//   }

function openEditModal(integration: Integration) {
  setDeletingIntegration(null);
  setEditingIntegration(integration);

  setForm({
    id: integration.id,
    provider: integration.provider,
    tenantId: integration.tenantId,
    displayName: integration.displayName,
    status: integration.status,
  });

  setFormError("");
  setModalOpen(true);
}

  async function handleSaveIntegration(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setFormError("");

    try {
      setSaving(true);

      if (editingIntegration) {
        const updates: UpdateIntegrationInput = {
          displayName: form.displayName.trim(),
          status: form.status,
        };

        await updateIntegration(
          editingIntegration.tenantId,
          editingIntegration.id,
          updates,
        );
      } else {
        await createIntegration({
          ...form,
          id: form.id.trim(),
          tenantId: form.tenantId.trim(),
          displayName: form.displayName.trim(),
        });
      }

      setModalOpen(false);
      setEditingIntegration(null);
      await loadIntegrations();
    } catch (error: unknown) {
      console.error("Failed to save integration:", error);

      setFormError(
        error instanceof Error ? error.message : "Unable to save integration.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteIntegration() {
    if (!deletingIntegration) return;

    try {
      setSaving(true);
      setError(null);

      await deleteIntegration(
        deletingIntegration.tenantId,
        deletingIntegration.id,
      );

      setDeletingIntegration(null);
      await loadIntegrations();
    } catch (error) {
      console.error("Failed to delete integration:", error);
      setError("Unable to delete integration.");
    } finally {
      setSaving(false);
    }
  }


  async function toggleConnection(integration: Integration) {
    const nextStatus =
      integration.status === "connected" ? "disconnected" : "connected";

    try {
      setSavingId(integration.id);
      setError(null);

      await updateIntegration(integration.tenantId, integration.id, {
        status: nextStatus,
      });

      await loadIntegrations();
    } catch (error) {
      console.error("Failed to update integration:", error);
      setError("Unable to update integration status.");
    } finally {
      setSavingId(null);
    }
  }

  const connectedCount = integrations.filter(
    (item) => item.status === "connected",
  ).length;

  return (
    <div className="integrations-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">PLATFORM CONNECTIVITY</div>
          <h1>Integrations</h1>
          <p>
            Manage identity providers and cloud environments connected to
            NexusIQ.
          </p>
        </div>

        <div className="identity-heading-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={loadIntegrations}
            disabled={loading}
          >
            <RefreshCw size={16} />
            {loading ? "Syncing..." : "Refresh"}
          </button>

          <button
            className="primary-button"
            type="button"
            onClick={openAddModal}
          >
            <Plus size={17} />
            Add Integration
          </button>
        </div>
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
          <p>Identity providers configured in your workspace.</p>
        </div>

        <span>
          {connectedCount} of {integrations.length} connected
        </span>
      </div>

      {error && <div className="identity-form-error">{error}</div>}

      <section className="integration-cards">
        {loading && <div className="empty-state">Loading integrations...</div>}

        {!loading &&
          !error &&
          integrations.map((integration) => {
            const details = providerDetails[integration.provider];

            return (
              <article className="integration-card" key={integration.id}>
                <div className="integration-card-top">
                  <div className={`integration-provider-icon ${details.color}`}>
                    {details.icon}
                  </div>

                  <span
                    className={`integration-card-status ${integration.status}`}
                  >
                    <span />
                    {integration.status}
                  </span>
                </div>

                <div className="integration-card-info">
                  <span className="integration-category">
                    {details.category}
                  </span>

                  <h3>{integration.displayName}</h3>
                  <p>{details.description}</p>
                </div>

                <div className="integration-card-metadata">
                  <div>
                    <span>Provider</span>
                    <strong>{integration.provider.toUpperCase()}</strong>
                  </div>

                  <div>
                    <span>Tenant ID</span>
                    <strong>{integration.tenantId}</strong>
                  </div>
                </div>

                <div className="integration-card-actions">
                  <button
                    type="button"
                    className="integration-config-button"
                    disabled={savingId === integration.id}
                    onClick={() => void toggleConnection(integration)}
                  >
                    <Settings2 size={15} />
                    {savingId === integration.id
                      ? "Updating..."
                      : integration.status === "connected"
                        ? "Disconnect"
                        : "Connect"}
                  </button>

                  <button
                    type="button"
                    className="integration-sync-button"
                    onClick={() => openEditModal(integration)}
                    title="Edit integration"
                    aria-label={`Edit ${integration.displayName}`}
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    type="button"
                    className="integration-sync-button"
                    // onClick={() => setDeletingIntegration(integration)}
                    onClick={() => {
                    setModalOpen(false);
                    setEditingIntegration(null);
                    setDeletingIntegration(integration);
                    }}
                    title="Delete integration"
                    aria-label={`Delete ${integration.displayName}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            );
          })}

        {!loading && !error && integrations.length === 0 && (
          <div className="empty-state">No integrations configured yet.</div>
        )}
      </section>

      <section className="integration-note">
        <ShieldCheck size={20} />
        <div>
          <strong>Secure integration management</strong>
          <p>
            Provider credentials and tokens will be managed securely through the
            NexusIQ backend and Azure Key Vault.
          </p>
        </div>
      </section>
      {modalOpen && (
        <div className="identity-modal-overlay">
          <div className="identity-modal">
            <div className="identity-modal-header">
              <h2>
                {editingIntegration ? "Edit Integration" : "Add Integration"}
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

            <form className="identity-form" onSubmit={handleSaveIntegration}>
              {!editingIntegration && (
                <>
                  <div className="identity-form-group">
                    <label htmlFor="integration-provider">Provider</label>
                    <select
                      id="integration-provider"
                      value={form.provider}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          provider: event.target
                            .value as Integration["provider"],
                        })
                      }
                    >
                      <option value="entra">Microsoft Entra ID</option>
                      <option value="okta">Okta</option>
                    </select>
                  </div>

                  <div className="identity-form-group">
                    <label htmlFor="integration-id">Integration ID</label>
                    <input
                      id="integration-id"
                      value={form.id}
                      onChange={(event) =>
                        setForm({ ...form, id: event.target.value })
                      }
                      placeholder="e.g. entra-integration-001"
                      required
                    />
                  </div>

                  <div className="identity-form-group">
                    <label htmlFor="integration-tenant">Tenant ID</label>
                    <input
                      id="integration-tenant"
                      value={form.tenantId}
                      onChange={(event) =>
                        setForm({ ...form, tenantId: event.target.value })
                      }
                      placeholder="Enter tenant ID"
                      required
                    />
                  </div>
                </>
              )}

              <div className="identity-form-group">
                <label htmlFor="integration-name">Display Name</label>
                <input
                  id="integration-name"
                  value={form.displayName}
                  onChange={(event) =>
                    setForm({ ...form, displayName: event.target.value })
                  }
                  placeholder="e.g. Microsoft Entra ID - Development"
                  required
                />
              </div>

              <div className="identity-form-group">
                <label htmlFor="integration-status">Status</label>
                <select
                  id="integration-status"
                  value={form.status}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      status: event.target.value as Integration["status"],
                    })
                  }
                >
                  <option value="disconnected">Disconnected</option>
                  <option value="connected">Connected</option>
                  <option value="error">Error</option>
                </select>
              </div>

              {formError && (
                <div className="identity-form-error">{formError}</div>
              )}

              <div className="identity-form-actions">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setEditingIntegration(null);
                  }}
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
                    : editingIntegration
                      ? "Update Integration"
                      : "Create Integration"}
                </button>
              </div>
        </form>
        </div>
        </div>
        )}

        
        


{deletingIntegration && (
  <div className="identity-modal-overlay">
    <div className="identity-modal">
      <div className="identity-modal-header">
        <h2>Delete Integration</h2>

        <button
          className="identity-modal-close"
          type="button"
          onClick={() => setDeletingIntegration(null)}
          disabled={saving}
        >
          <X size={17} />
        </button>
      </div>

      <p>
        Are you sure you want to delete{" "}
        <strong>{deletingIntegration.displayName}</strong>?
        This action cannot be undone.
      </p>

      <div className="identity-form-actions">
        <button
          className="secondary-button"
          type="button"
          onClick={() => setDeletingIntegration(null)}
          disabled={saving}
        >
          Cancel
        </button>

        <button
          className="primary-button"
          type="button"
          onClick={() => void handleDeleteIntegration()}
          disabled={saving}
        >
          {saving ? "Deleting..." : "Delete Integration"}
        </button>
      </div>
    </div>
  </div>
)}

    </div> 
  );
}

