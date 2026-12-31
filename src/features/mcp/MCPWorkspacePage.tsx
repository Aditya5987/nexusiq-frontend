
import { useState } from "react";
import {
  Server,
  Play,
  RefreshCw,
  Terminal,
  CheckCircle2,
  CircleAlert,
  Copy,
  Code2,
} from "lucide-react";

type MCPServer = {
  id: string;
  name: string;
  provider: string;
  endpoint: string;
  status: "Connected" | "Disconnected";
  tools: string[];
};

const initialServers: MCPServer[] = [
  {
    id: "entra",
    name: "Entra MCP Server",
    provider: "Microsoft Entra ID",
    endpoint: "http://localhost:8001/mcp",
    status: "Connected",
    tools: ["list_entra_users", "get_entra_user", "list_entra_groups"],
  },
  {
    id: "okta",
    name: "Okta MCP Server",
    provider: "Okta",
    endpoint: "http://localhost:8003/mcp",
    status: "Disconnected",
    tools: ["list_okta_users", "get_okta_user", "list_okta_groups"],
  },
];

export default function MCPWorkspacePage() {
  const [servers, setServers] = useState(initialServers);
  const [selectedServer, setSelectedServer] = useState("entra");
  const [selectedTool, setSelectedTool] = useState("list_entra_users");
  const [argumentsJson, setArgumentsJson] = useState("{}");
  const [result, setResult] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);

  const activeServer = servers.find(
    (server) => server.id === selectedServer
  );

  const handleServerChange = (serverId: string) => {
    const server = servers.find((item) => item.id === serverId);
    setSelectedServer(serverId);
    setSelectedTool(server?.tools[0] ?? "");
    setResult("");
  };

  const handleExecute = () => {
    if (!activeServer || activeServer.status !== "Connected") {
      setResult("Error: MCP server is not connected.");
      return;
    }

    try {
      JSON.parse(argumentsJson);
    } catch {
      setResult("Error: Invalid JSON arguments.");
      return;
    }

    setIsExecuting(true);
    setResult(
      JSON.stringify(
        {
          message: "Demo execution only. Backend MCP connection is not configured yet.",
          server: activeServer.name,
          tool: selectedTool,
          arguments: JSON.parse(argumentsJson),
        },
        null,
        2
      )
    );
    setIsExecuting(false);
  };

  const toggleServer = (serverId: string) => {
    setServers((current) =>
      current.map((server) =>
        server.id === serverId
          ? {
              ...server,
              status:
                server.status === "Connected"
                  ? "Disconnected"
                  : "Connected",
            }
          : server
      )
    );
  };

  return (
    <div className="mcp-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">MODEL CONTEXT PROTOCOL</div>
          <h1>MCP Workspace</h1>
          <p>Manage MCP servers, discover tools and execute operations.</p>
        </div>

        <button
          className="primary-button"
          type="button"
          onClick={() => setResult("Demo refresh completed. No live server check performed.")}
        >
          <RefreshCw size={16} />
          Refresh Servers
        </button>
      </div>

      <section className="mcp-summary">
        <div className="mcp-summary-card">
          <Server size={21} />
          <div>
            <strong>{servers.length}</strong>
            <span>MCP Servers</span>
          </div>
        </div>

        <div className="mcp-summary-card">
          <CheckCircle2 size={21} />
          <div>
            <strong>
              {servers.filter((server) => server.status === "Connected").length}
            </strong>
            <span>Connected Servers</span>
          </div>
        </div>

        <div className="mcp-summary-card">
          <Code2 size={21} />
          <div>
            <strong>
              {servers.reduce((total, server) => total + server.tools.length, 0)}
            </strong>
            <span>Registered Tools</span>
          </div>
        </div>
      </section>

      <div className="mcp-workspace-grid">
        <section className="panel mcp-servers-panel">
          <div className="panel-heading">
            <div>
              <h3>MCP Servers</h3>
              <p>Configured tool providers</p>
            </div>
          </div>

          {servers.map((server) => (
            <div
              className={`mcp-server-card ${selectedServer === server.id ? "selected" : ""}`}
              key={server.id}
              onClick={() => handleServerChange(server.id)}
            >
              <div className="mcp-server-icon">
                <Server size={19} />
              </div>

              <div className="mcp-server-info">
                <strong>{server.name}</strong>
                <span>{server.provider}</span>
                <small>{server.tools.length} tools available</small>
              </div>

              <span className={`mcp-status ${server.status.toLowerCase()}`}>
                <span />
                {server.status}
              </span>

              <button
                className="mcp-toggle-button"
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  toggleServer(server.id);
                }}
              >
                {server.status === "Connected" ? "Disconnect" : "Connect"}
              </button>
            </div>
          ))}
        </section>

        <section className="panel mcp-execution-panel">
          <div className="panel-heading">
            <div>
              <h3>Tool Execution</h3>
              <p>Select a server and execute an MCP tool</p>
            </div>
            <Terminal size={20} color="#5276b8" />
          </div>

          <label className="mcp-field-label">MCP Server</label>
          <select
            className="mcp-input"
            value={selectedServer}
            onChange={(event) => handleServerChange(event.target.value)}
          >
            {servers.map((server) => (
              <option key={server.id} value={server.id}>
                {server.name}
              </option>
            ))}
          </select>

          <label className="mcp-field-label">Available Tool</label>
          <select
            className="mcp-input"
            value={selectedTool}
            onChange={(event) => setSelectedTool(event.target.value)}
          >
            {activeServer?.tools.map((tool) => (
              <option key={tool} value={tool}>
                {tool}
              </option>
            ))}
          </select>

          <label className="mcp-field-label">Tool Arguments (JSON)</label>
          <textarea
            className="mcp-arguments"
            value={argumentsJson}
            onChange={(event) => setArgumentsJson(event.target.value)}
            spellCheck={false}
          />

          <button
            className="primary-button mcp-execute-button"
            type="button"
            onClick={handleExecute}
            disabled={isExecuting}
          >
            <Play size={16} />
            {isExecuting ? "Executing..." : "Execute Tool"}
          </button>

          <div className="mcp-result-header">
            <div>
              <Terminal size={16} />
              <strong>Execution Result</strong>
            </div>
            <button
              type="button"
              className="mcp-copy-button"
              onClick={() => navigator.clipboard?.writeText(result)}
              disabled={!result}
            >
              <Copy size={14} />
              Copy
            </button>
          </div>

          <pre className="mcp-result">
            {result || "Tool execution output will appear here."}
          </pre>

          <div className="mcp-demo-notice">
            <CircleAlert size={16} />
            Demo interface: actual MCP tool execution will be connected to the
            NexusIQ backend in a later step.
          </div>
        </section>
      </div>
    </div>
  );
}
