Tool Development
================

Tool Development covers how agents and flows connect to other systems.
It explains Sparkflows and connector tools, App Actions, workflows as tools, MCP servers,
the REST API, files and documents, and custom code.
Use tools when the agent should decide what to call, and fixed steps when an action must always happen.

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

   tools-connectors.rst
   app-actions.rst
   app-action-apps/index.rst
   workflows-as-tools.rst
   files-documents.rst
   code-node.rst
