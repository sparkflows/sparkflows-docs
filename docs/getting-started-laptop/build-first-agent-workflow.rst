Step 5: Build Your First Agent Workflow
=======================================

In step 3 you built an agent from a form. Here you build one as a **workflow**
of nodes: an **Input** node takes a question, an **Agent** node answers it
with your LLM, and an **Output** node returns the answer. Then you run it. It
takes about ten minutes. You need the LLM connection from
:doc:`/getting-started-laptop/load-sample-agents`.

.. contents:: On this page
   :local:
   :depth: 1

Open the agent editor
---------------------

#. Open your project, for example ``My_First_Agent``, from **Projects**, and
   click **Agents** in the left menu.

#. Click **Create Agents**, then **Agent Orchestration**.

   .. figure:: ../_assets/getting-started-laptop/50-create-agents.png
      :alt: The Create Agents window with Agent Studio and Agent Orchestration
      :width: 90%

   The agent editor opens with the nodes on the left.

#. Type a **Name** at the top, for example ``Ask-Helper-Flow``. Names cannot
   contain spaces.

Add the nodes
-------------

#. From **Commonly used** on the left, drag **Input**, **Agent** and
   **Output** onto the canvas, in that order from left to right.

#. Link them: drag from the small handle on the right of **Input** to the
   **Agent** node, then from the handle on the right of **Agent** to the
   **Output** node.

   .. figure:: ../_assets/getting-started-laptop/51-agent-flow.png
      :alt: The agent editor with Input, Agent and Output nodes linked in a row
      :width: 90%

Set up the Input node
---------------------

The Input node holds the values a run starts with.

#. Double-click **Input**, then click **Add input**.

#. Fill in the row:

   * **Name**: ``question``
   * **Value**: ``What is a workflow in Sparkflows?``. This is the default;
     you can change it each time you run.
   * **Description**: ``The question to answer``

   .. figure:: ../_assets/getting-started-laptop/52-input-node.png
      :alt: The Input node with one input named question and its default value
      :width: 90%

#. Click **Save**.

Set up the Agent node
---------------------

#. Double-click **Agent**. The left panel, **What arrives here**, shows the
   ``question`` field from the Input node.

#. On **LLM Configuration**, set **Select Connection** to ``LLM-Connection``,
   the Gemini connection from step 2. Leave the other settings as they are.

   .. figure:: ../_assets/getting-started-laptop/53-agent-node-model.png
      :alt: The Agent node's LLM Configuration tab with a Gemini connection selected
      :width: 90%

#. Click the **Agent Instruction** tab and fill in:

   * **Agent Description**: ``Answers questions from people who are new to
     Sparkflows``
   * **Agent Instructions**::

        You are a friendly helper for people who are new to Sparkflows.
        Answer the question in two or three short sentences, in plain words.
        If you are not sure of an answer, say so instead of guessing.

   .. figure:: ../_assets/getting-started-laptop/54-agent-node-instructions.png
      :alt: The Agent node's Agent Instruction tab with a description and instructions
      :width: 90%

#. Click **Save**.

The Output node needs no setup: left empty, it returns the agent's answer.

Run it
------

#. Click **Save** at the top of the editor, then **Execute**. The
   **Execute Agent** page opens with the ``question`` input already filled
   in. Change the question if you like.

   .. figure:: ../_assets/getting-started-laptop/55-execute-agent.png
      :alt: The Execute Agent page with the question input filled in
      :width: 90%

#. Click **Execute**. After a few seconds the run shows **COMPLETED** and the
   answer appears under **Result**.

   .. figure:: ../_assets/getting-started-laptop/56-agent-flow-result.png
      :alt: The run marked COMPLETED with three of three nodes done and the agent's answer under Result
      :width: 90%

   **Execution Timeline** shows each node's step, **Developer Result** what
   each node produced, and **Logs** every event of the run.

Add more nodes
--------------

Add nodes between **Input** and **Output** to give the agent more to work
with: **Files** to read a CSV, Excel or PDF file, **App Action** to act in a
connected app, **Decision** to branch, or **Approval** to wait for a person.
The **+ Tool** button on the Agent node gives it tools to call.

To learn more, see :doc:`/agentic-ai-guide/quick-start/first-agent`.

You have finished the getting started guide.
