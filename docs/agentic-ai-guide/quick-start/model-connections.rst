Connections: How Agents Reach Models and Apps
=============================================

A **connection** stores the address and the key or password of something your
agents use: an LLM, a database, or an app such as Slack. Agents refer to it by
name and never see the secret.

So you can share an agent without sharing a password, and change a password
without editing any agent.

.. note::

   Creating connections needs administrator access.

.. contents:: On this page
   :local:
   :depth: 1

Where connections live
----------------------

Go to **Administration** → **Global/Group Connections**. The list shows every
connection you can use, with its type (``azureOpenAI``, ``mysql``,
``postgresql``, ``mcp``, ``salesforce``, ``pinecone`` …) and the group it
belongs to.

Add a connection
----------------

Click **Add Connection**. The window has three steps:

#. **Select Connector**: pick a category, then what you want to connect to.
#. **Configure**: give the connection a clear name and fill in the form.
#. **Preview & Save**: click **Test Connection**. When it succeeds, click
   **Save**.

.. figure:: /_assets/connect-llm/llm-tab.png
   :alt: The Add Connection window with the categories All, Storage, Compute, LLM, Vector DB, API, Agent and Tools
   :width: 100%

.. list-table::
   :header-rows: 1
   :widths: 22 78

   * - Category
     - Use it for
   * - **LLM**
     - The model that powers every agent. **Start here:** :doc:`/connect-llm/index`.
   * - **Storage**
     - Databases and file stores an agent reads or writes.
   * - **Vector DB**
     - Pinecone, FAISS, Milvus, Weaviate. Needed for
       :doc:`Knowledge </agentic-ai-guide/building-agents/rag-knowledge>`.
   * - **API**
     - HTTP endpoints.
   * - **Agent**
     - MCP servers and agent-to-agent connections.
   * - **Compute**
     - External compute for workflows an agent runs.

.. important::

   Always test before you save. A connection that was never tested can fail
   later inside an agent run, where the cause is harder to see.

Saved keys and passwords are encrypted and are not shown again.

Who can use it: connection scope
--------------------------------

.. list-table::
   :header-rows: 1
   :widths: 18 82

   * - Scope
     - Who can use it
   * - **Global**
     - Everyone in the workspace.
   * - **Group**
     - Members of that group.
   * - **Project**
     - The project owner, and groups the project is shared with.

.. tip::

   Put the shared Model connection at **Global** or **Group** scope so every
   builder can select it. Keep credentials for production systems of record at
   **Project** scope, so only the right team can point an agent at them.

Which connections agents need
-----------------------------

.. list-table::
   :header-rows: 1
   :widths: 26 34 40

   * - Type
     - Needed for
     - Detailed setup
   * - **LLM**
     - Every agent - the **Model** field.
     - :doc:`/user-guide/connection/gen-ai-connection/index`
   * - **Storage**
     - ``Read JDBC``, Snowflake, Salesforce, SharePoint tools.
     - :doc:`/user-guide/connection/storage-connection/index`
   * - **Vector Database**
     - Knowledge and RAG.
     - :doc:`/user-guide/connection/vector-database-connection/index`
   * - **Compute**
     - Workflows that run on external compute.
     - :doc:`/user-guide/connection/compute-connection/index`

The full reference for every connector type is
:doc:`/user-guide/connection/index`.

What not to do
--------------

.. caution::

   Never put a credential, API key or token into an agent's **Instructions**,
   into a **skill**, or into **AGENTS.md**. All three are prompt text: they are
   sent to the model provider on every call, they appear in run traces, and
   anyone who can open the agent can read them.

   Credentials belong in a connection. Nowhere else.

