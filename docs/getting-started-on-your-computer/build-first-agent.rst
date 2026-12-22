Step 4: Build Your First Agent
==============================

On this page you build an agent that checks expenses against a simple company
expense policy. First you build it from a form and chat with it. Then you
build it as an **agent workflow** of nodes, which an app can run later. You
need the ``LLM-Connection`` from
:doc:`/getting-started-on-your-computer/connect-free-llm`.

.. contents:: On this page
   :local:
   :depth: 1

Create a project
----------------

#. Click the compass icon in the top bar, then **Start a new guide**.

#. Click **Just learning**, then **AI agent**, then **Build my own**.

#. Keep the project name ``My-first-project``, or type your own. Use letters,
   numbers, ``-`` or ``_`` instead of spaces. Click **Create project and
   start**.

   .. figure:: ../_assets/getting-started-laptop/30-build-agent-project.png
      :alt: The Getting started guide asking for a project name, with My-first-project typed in
      :width: 90%

   The project's **Agents** page opens.

   .. figure:: ../_assets/getting-started-laptop/31-agents-page.png
      :alt: The project's Agents page with Single agent, Agent orchestration, Agent from template and Import agent
      :width: 90%

Build an agent from a form
--------------------------

#. Click **Single agent**. The agent opens on its **Build** tab.

#. Fill in the agent:

   * **Name** (at the top left): ``Expense-Policy-Helper``. Agent names
     cannot contain spaces.
   * **Model Connection**: ``LLM-Connection``. **Ready** appears next to it
     when the connection works.
   * **Description**: ``Answers employee questions about the company travel
     and expense policy.``
   * **Category**: ``Finance``.
   * **Instructions**::

        You help employees with the company expense policy. Policy: meals up
        to 75 per person per day; flights must be economy class for trips
        under 6 hours; hotels up to 200 per night; equipment over 1000 needs
        manager approval; every expense needs a receipt. Answer in two or
        three short sentences, say whether the expense is allowed, and name
        the rule you used.

   .. figure:: ../_assets/getting-started-laptop/32-single-agent-form.png
      :alt: The Single Agent Build tab with name, model connection, description, category and instructions filled in
      :width: 90%

   **Improve** rewrites your instructions for you. The **Configuration**
   panel on the right adds what the agent can work with: **Tools**,
   **Knowledge** (your documents), **Skills**, **MCP Servers** and
   **Guardrails**.

#. Click **Create Agent**.

#. Click the **Chat** tab, type ``Can I book a business-class flight for a
   3-hour trip?`` and press **Enter**.

   .. figure:: ../_assets/getting-started-laptop/33-agent-chat.png
      :alt: The Chat tab with the question and the agent's answer that the expense is not allowed, marked Completed
      :width: 90%

   Under the answer you see how long it took and how many tokens it used.
   The **Runs** tab keeps every run. Click **Close** when you are done.

Build an agent workflow
-----------------------

An agent workflow does the same job with nodes on a canvas: an **Input** node
takes the request, an **Agent** node answers it with your LLM, and an
**Output** node returns the answer. You can add more nodes between them
later.

#. On the project's **Agents** page, click **Create Agents**, then **Agent
   Orchestration**.

   .. figure:: ../_assets/getting-started-laptop/49-create-agents.png
      :alt: The Create Agents window with Agent Studio, Agent Orchestration and Agent From Template
      :width: 60%

   The agent editor opens with the nodes on the left.

   .. figure:: ../_assets/getting-started-laptop/50-agent-editor.png
      :alt: The empty agent editor with Input, Agent, Output and other nodes under Commonly used
      :width: 90%

#. Type ``Expense-Review-Flow`` in **Name** at the top.

#. From **Commonly used**, drag **Input**, **Agent** and **Output** onto the
   canvas, from left to right. Then link them: drag from the small handle on
   the right of **Input** to **Agent**, and from the handle on the right of
   **Agent** to **Output**.

   .. figure:: ../_assets/getting-started-laptop/51-agent-flow.png
      :alt: The agent editor with Input, Agent and Output nodes linked in a row
      :width: 90%

#. Double-click **Input**, click **Add input**, and fill in the row:

   * **Name**: ``expense_request``
   * **Value**: ``Client dinner for 2 people costing 140, receipt attached.``
     This is the default; you can change it each time you run.
   * **Description**: ``The expense the employee wants to claim``

   .. figure:: ../_assets/getting-started-laptop/52-input-node.png
      :alt: The Input node with one input named expense_request and its default value
      :width: 90%

   Click **Save**.

#. Double-click **Agent**. The **What arrives here** panel shows the
   ``expense_request`` field from the Input node. On **LLM Configuration**,
   set **Select Connection** to ``LLM-Connection`` and **Temperature** to
   ``0.2``.

   .. figure:: ../_assets/getting-started-laptop/53-agent-node-model.png
      :alt: The Agent node's LLM Configuration tab with LLM-Connection selected and temperature 0.2
      :width: 90%

#. On the **Agent Instruction** tab, fill in:

   * **Agent Description**: ``Checks an expense claim against the company
     expense policy.``
   * **Agent Instructions**::

        You review the expense in expense_request against the company expense
        policy. Policy: meals up to 75 per person per day; flights must be
        economy class for trips under 6 hours; hotels up to 200 per night;
        equipment over 1000 needs manager approval; every expense needs a
        receipt. Reply with a first line of APPROVED, NEEDS APPROVAL or
        REJECTED, then one or two short sentences that name the rule you used.

   .. figure:: ../_assets/getting-started-laptop/54-agent-node-instructions.png
      :alt: The Agent node's Agent Instruction tab with a description and instructions
      :width: 90%

   Click **Save**.

#. Double-click **Output**, click **+**, and fill in the row:

   * **Name this output**: ``decision``
   * **Take it from which node**: ``2:Agent``
   * **Which field**: ``analysis``
   * **Show as**: ``Text``

   .. figure:: ../_assets/getting-started-laptop/55-output-node.png
      :alt: The Output node returning the analysis field of the Agent node as text, named decision
      :width: 90%

   Click **Save**.

#. Click **Save** at the top of the editor, then **Execute**. The **Execute
   Agent** page opens with ``expense_request`` already filled in. Change it if
   you like.

   .. figure:: ../_assets/getting-started-laptop/56-execute-agent.png
      :alt: The Execute Agent page with the expense_request input filled in
      :width: 90%

#. Click **Execute**. After a few seconds the run shows **COMPLETED** and the
   decision appears under **Result**.

   .. figure:: ../_assets/getting-started-laptop/57-agent-flow-result.png
      :alt: The run marked COMPLETED with the decision APPROVED under Result
      :width: 90%

   **Execution Timeline** shows each node's step, **Developer Result** what
   each node produced, and **Logs** every event of the run.

Both agents are listed on the project's **Agents** page. To learn more, see
:doc:`/agentic-ai-guide/quick-start/first-agent`.

Next: sample apps
-----------------

:doc:`/getting-started-on-your-computer/load-sample-apps`: load a ready-made app and use
it.
