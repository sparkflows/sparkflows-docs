Step 3: Build Your First Agent
==============================

On this page you build a small helper agent of your own and chat with it. It
takes about five minutes. You need the LLM connection from
:doc:`/getting-started-laptop/load-sample-agents`.

.. contents:: On this page
   :local:
   :depth: 1

Start an agent project
----------------------

#. Click the compass icon in the top bar, then **Start a new guide**.

#. Click **Just learning**, then **AI agent**, then **Build my own**.

#. Name the project, for example ``My_First_Agent``. Use letters, numbers,
   ``-`` or ``_`` instead of spaces. Click **Create project and start**.

   .. figure:: ../_assets/getting-started-laptop/30-build-agent-project.png
      :alt: The Getting started guide asking for a project name, with My_First_Agent typed in
      :width: 90%

   The project's **Agents** page opens. The checklist in the corner lists
   the steps left. Click it to open it.

   .. figure:: ../_assets/getting-started-laptop/31-build-agent-checklist.png
      :alt: The Build your first agent checklist next to the project's Agents page
      :width: 90%

Create the agent
----------------

#. Click **Single agent**. The agent opens on its **Build** tab.

#. Fill in the agent:

   * **Name** (at the top left): ``Sparkflows_Helper``. Agent names cannot
     contain spaces.
   * **Model Connection**: ``LLM-Connection``. **Ready** appears next to it
     when the connection works.
   * **Description**: ``Answers simple questions from people who are new to
     Sparkflows``.
   * **Instructions**: tell the agent how to behave, in plain words::

        You are a friendly helper for people who are new to Sparkflows.
        Answer in two or three short sentences, in plain words.
        If you are not sure of an answer, say so instead of guessing.

     **Generate** writes instructions from the description for you.

   .. figure:: ../_assets/getting-started-laptop/32-single-agent-form.png
      :alt: The Single Agent Build tab with name, model connection, description and instructions filled in
      :width: 90%

#. Click **Create Agent**.

Chat with it
------------

#. Click the **Chat** tab.

#. Type a question, for example ``What is a workflow in Sparkflows?``, and
   press **Enter**.

   .. figure:: ../_assets/getting-started-laptop/33-agent-chat.png
      :alt: The Chat tab with the question and the agent's answer, marked Completed
      :width: 90%

   Under the answer you see how long it took and how many tokens it used.
   The **Runs** tab keeps every run.

Give the agent tools
--------------------

This agent can only talk. On the **Build** tab, the **Configuration** panel
adds what it can work with: **Tools** (workflows and nodes it can call),
**Knowledge** (your documents), **Skills**, **MCP Servers** and
**Guardrails**.

For an agent that reads a file with a tool, see
:doc:`/agentic-ai-guide/quick-start/first-agent`.

Next: sample apps
-----------------

:doc:`/getting-started-laptop/load-sample-apps`: load a ready-made app.
