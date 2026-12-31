import { createBrowserRouter } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardPage from "../features/dashboard/DashboardPage";
import IdentitiesPage from "../features/identities/IdentitiesPage";
import IntegrationsPage from "../features/integrations/IntegrationsPage";
import FindingsPage from "../features/findings/FindingsPage";
import MCPWorkspacePage from "../features/mcp/MCPWorkspacePage";
import AIAssistantPage from "../features/ai-agent/AIAssistantPage";
import CloudAccountsPage from "../features/cloud-accounts/CloudAccountsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "identities",
        element: <IdentitiesPage />,
      },
      {
        path: "integrations",
        element: <IntegrationsPage />,
      },
      {
        path: "findings",
        element: <FindingsPage />,
      },
      {
        path: "mcp",
        element: <MCPWorkspacePage />,
      },
      {
        path: "ai-agent",
        element: <AIAssistantPage />,
      },
      {
        path: "cloud-accounts",
        element: <CloudAccountsPage />,
      },
    ],
  },
]);
