Tools and Connectors
====================

Tools let an agent work in other systems. It can send a Slack message, read a Google Sheet or query a database.
This section lists every tool and connector, and shows you how to set them up.
Use a tool when the agent should decide what to call. Use a fixed step, such as an App Action, when something must always happen.

.. grid:: 1 1 2 2
   :gutter: 3

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/tools-connectors`

      How tools work: where they come from, adding a connector, and choosing the operations an agent needs.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/sparkflows-tools`

      The 37 tools that ship with the platform, from Read CSV to REST API Client.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/connector-tools/index`

      Tools for 22 business apps and databases, including Slack, GitHub, Notion, Stripe and Email: connection and every tool.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/app-actions`

      Adding fixed steps that read from or write to your business apps every time a flow runs.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/app-action-apps/index`

      The 17 apps you can use in an App Action, with a page for each one.

   .. grid-item-card:: :doc:`/agentic-ai-guide/app-action-catalogue`

      Every App Action, with its inputs and outputs.

   .. grid-item-card:: :doc:`/tools-integrations/enterprise-applications`

      Connecting Google, Microsoft 365, Salesforce, Jira, Slack and database accounts.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/workflows-as-tools`

      Adding a saved workflow to an agent as a tool it can call.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/mcp-servers`

      Connecting an MCP server and its tools to Sparkflows agents.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/rest-apis`

      Running and monitoring agents from your own systems over the REST API.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/files-documents`

      Reading and writing files such as CSV, Excel, JSON, PDFs and images.

   .. grid-item-card:: :doc:`/agentic-ai-guide/tools-integrations/code-node`

      Running your own logic in Python or JavaScript as a step in a flow.

.. toctree::
   :hidden:

   Tools Overview <tools-connectors>
   Sparkflows Tools <sparkflows-tools>
   Connector Tools <connector-tools/index>
   App Actions <app-actions>
   App Action Apps <app-action-apps/index>
   App Action Lookup </agentic-ai-guide/app-action-catalogue>
   Enterprise Applications </tools-integrations/enterprise-applications>
   Workflows as Tools <workflows-as-tools>
   MCP Servers <mcp-servers>
   Programmatic Agent Invocation <rest-apis>
   Read/Write Files <files-documents>
   Code Node <code-node>
