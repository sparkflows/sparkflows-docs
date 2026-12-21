Step 2: Load Sample Agents
==========================

Sparkflows comes with ready-made agents. On this page you connect Sparkflows
to an LLM, load a sample agent, and ask it to answer.

.. contents:: On this page
   :local:
   :depth: 1

Connect an LLM
--------------

An agent needs an LLM to think with. Sparkflows reaches the LLM through a
**connection**. If you don't have an LLM account yet, a free **Google Gemini**
API key is enough for everything in this guide.

#. Get a free API key from `Google AI Studio <https://aistudio.google.com/apikey>`_:
   sign in with a Google account, click **Create API key**, and copy the key.

#. In Sparkflows, go to **Administration** → **Global/Group Connections**.
   Click **Add Connection**, then **Add Connection For All**.

#. Click the **LLM** tab, then **Google Gemini**.

   .. figure:: ../_assets/getting-started-laptop/20-connection-llm-types.png
      :alt: The Add Connection window on the LLM tab, showing Amazon Bedrock, Anthropic, Azure OpenAI, Google Gemini and OpenAI
      :width: 90%

#. Fill in the form:

   * **Connection Name**: ``LLM-Connection``. The sample agents and apps
     look for a connection with this name.
   * **Authentication**: keep **API key (Gemini API)**.
   * **Google Api Key**: paste your key.
   * **Gemini Chat Model**: keep ``gemini-2.5-flash``.

   Leave the other fields as they are, and click **Next**.

   .. figure:: ../_assets/getting-started-laptop/21-connection-gemini-form.png
      :alt: The Google Gemini connection form with Connection Name, Description, Host URL, Authentication and Google Api Key
      :width: 90%

#. Click **Test Connection**. When it says **Successfully Connected**, click
   **Save**.

   .. figure:: ../_assets/getting-started-laptop/22-connection-test-ok.png
      :alt: The Preview and Save step of the Gemini connection, with the message Successfully Connected
      :width: 90%

   This screenshot was taken on a Mac that already had a connection named
   ``LLM-Connection``, so it shows another name.

To use OpenAI, Anthropic, Azure OpenAI or Amazon Bedrock instead, see
:doc:`/agentic-ai-guide/quick-start/model-connections`.

Load a sample agent
-------------------

The **Getting started** guide picks a sample for you and loads it into a
project of its own.

#. Click the compass icon in the top bar, then **Start a new guide**.

#. Under **Which industry do you work in?**, click **Just learning**. It has
   short samples that teach the basics. You can pick your own industry
   instead.

   .. figure:: ../_assets/getting-started-laptop/11-guide-industry.png
      :alt: The Getting started guide asking which industry you work in, with Just learning marked New here? Start here
      :width: 90%

#. Under **What would you like to build first?**, click **AI agent**.

   .. figure:: ../_assets/getting-started-laptop/12-guide-what-to-build.png
      :alt: The Getting started guide offering Workflow, AI agent and App
      :width: 90%

#. Under **How do you want to start your agent?**, click **Start from a
   sample**.

   .. figure:: ../_assets/getting-started-laptop/13-guide-agent-how.png
      :alt: The Getting started guide offering Start from a sample or Build my own
      :width: 90%

#. The guide lists the agent samples that are most likely to work on your
   Mac. On the first one, **AgenticAI-Intermediate**, click **Load sample and
   start**. It loads a *Customer Support Assistant* agent.

   .. figure:: ../_assets/getting-started-laptop/14-guide-agent-samples.png
      :alt: Recommended agent samples for Just learning, each with a Load sample and start button
      :width: 90%

   **Browse more agent samples** below the list shows every agent sample, in
   every industry.

#. The sample is loaded. A checklist opens in the corner of the screen and
   follows you through the next steps.

   .. figure:: ../_assets/getting-started-laptop/15-agent-sample-ready.png
      :alt: Your sample is ready, with View it, Edit it and Run it, and the Run your first agent checklist
      :width: 90%

Run the sample agent
--------------------

#. Click **Run it**. The **Execute Agent** page opens.

#. Click **Execute**. This agent needs no inputs.

#. The answer appears under **Result**. The **Execution Timeline**,
   **Developer Result** and **Logs** tabs show how the agent got there: the
   model it called, the tokens it used, and each step.

   .. figure:: ../_assets/getting-started-laptop/17-agent-answer.png
      :alt: The Execute Agent page with the run Completed and the agent's answer under Result
      :width: 90%

If Sparkflows shows **Fix connections to run this agent** instead, the agent
cannot reach its LLM. Check that your connection is named ``LLM-Connection``
and that **Test Connection** works. To point the agent at another connection:

#. Click the agent's name at the top of the page to open it in the editor.
#. Double-click the **Agent** node.
#. In **Select Connection**, choose your connection, then click **Save** in
   the node, and **Save** in the editor.

.. figure:: ../_assets/getting-started-laptop/23-agent-node-connection.png
   :alt: The Agent node settings with Select Connection set to a Gemini connection
   :width: 90%

Find the samples later
----------------------

Each sample lives in its own project, named after the sample. Open it from
**Projects**. To load samples in bulk, see
:doc:`/installation/operations/load-sample-projects`.

Next: your first agent
----------------------

:doc:`/getting-started-laptop/build-first-agent`: build a simple agent of your
own.
