Getting Started with Sparkflows Agents
======================================

An **agent** is an AI assistant that does a job for you. It reads your request,
uses the tools you give it, such as a file, a database or Slack, and returns an
answer or takes an action.

Follow the three steps below. At the end you will have an agent that answers
questions from your own file, and a chat window your colleagues can use.

Before you start
----------------

* **Sparkflows is running and you can sign in.** If not, see
  :doc:`how to install Sparkflows </getting-started-on-your-computer/install-setup>`.
* **You have a project.** It is the folder that holds your agents, workflows and
  data. See :doc:`how to create a project </user-guide/quick-start/1-create-application>`.

Build your first agent in three steps
-------------------------------------

.. grid:: 1 2 3 3
   :gutter: 3
   :class-container: sf-step-cards

   .. grid-item-card:: Step 1: Connect an LLM
      :link: /connect-llm/index
      :link-type: doc
      :img-top: /_assets/get-started/step-2-connect-llm.svg
      :img-alt: Illustration of connecting an LLM provider with an API key

      Give your agents an AI model: an open model, Gemini, Claude or OpenAI.
      Skip this if your company has already set one up.

   .. grid-item-card:: Step 2: Build Your First Agent
      :link: /agentic-ai-guide/quick-start/first-agent
      :link-type: doc
      :img-top: /_assets/get-started/step-4-build-agent.svg
      :img-alt: Illustration of an agent workflow with input, agent and output nodes

      Fill in a form, give the agent a file to read, and try it in a chat.

   .. grid-item-card:: Step 3: Turn It into a Chatbot
      :link: /agentic-ai-guide/quick-start/agent-chatbot
      :link-type: doc
      :img-top: /_assets/get-started/step-3-sample-agents.svg
      :img-alt: Illustration of an agent answering in a chat

      Share the agent with your colleagues as a chat window.

**Want to see one working first?** Sparkflows comes with ready-made agents. Do
Step 1, then :doc:`load a sample agent
</getting-started-on-your-computer/load-sample-agents>` and run it.

Choose how to build
-------------------

There are three ways to build an agent. Start with the first one. You can move
to the canvas later without starting again.

.. list-table::
   :header-rows: 1
   :widths: 28 44 28

   * - Way to build
     - Choose it when
     - Learn more
   * - **Agent Studio**, a form
     - One agent with a few tools can do the job. **Start here.**
     - :doc:`/agentic-ai-guide/building-agents/agent-studio`
   * - **Agent Orchestration**, a canvas
     - You need several agents, fixed steps, branches or a person's approval.
     - :doc:`/agentic-ai-guide/agent-orchestration/index`
   * - **AI Assistant**, a chat
     - You want to describe the agent in plain English and have it built for you.
     - :doc:`/agentic-ai-guide/ai-assistant`

What to do next
---------------

.. list-table::
   :header-rows: 1
   :widths: 55 45

   * - You want the agent to
     - Go to
   * - Use Slack, Gmail, Jira, a database or another app
     - :doc:`/agentic-ai-guide/tools-integrations/index`
   * - Answer from your documents
     - :doc:`/agentic-ai-guide/building-agents/rag-knowledge`
   * - Ask a person before it does something important
     - :doc:`/agentic-ai-guide/safety-guardrails/human-in-the-loop`
   * - Run from a form that your colleagues fill in
     - :doc:`/agentic-ai-guide/agent-app`
   * - Run on a schedule or when something happens
     - :doc:`/agentic-ai-guide/triggers-automation/index`
   * - Be called by your own systems
     - :doc:`/agentic-ai-guide/deploy-monitor/deploy-agents`

If something does not work
--------------------------

.. list-table::
   :header-rows: 1
   :widths: 45 55

   * - What you see
     - What to do
   * - *No model connection is selected*
     - Choose your LLM in **Model Connection**, at the top of the agent's
       **Build** tab.
   * - The **Model Connection** list is empty
     - No LLM is connected yet. Do Step 1, or ask your administrator.
   * - There is no **Administration** in the top bar
     - You are not an administrator. Ask yours to add the LLM.
   * - The agent answers without using its tool
     - Say in its **Instructions** when to use the tool, for example *Always read
       the FAQ before answering*. If that does not help, try a larger model.

.. toctree::
   :hidden:

   agents-function.rst
   Step 1: Connect an LLM </connect-llm/index>
   first-agent.rst
   agent-chatbot.rst
   model-connections.rst
