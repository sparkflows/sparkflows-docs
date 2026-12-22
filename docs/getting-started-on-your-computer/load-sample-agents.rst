Step 3: Load Sample Agents
==========================

Sparkflows comes with ready-made agents. On this page you load a sample agent
and run it. It uses the ``LLM-Connection`` from
:doc:`/getting-started-on-your-computer/connect-free-llm`.

.. contents:: On this page
   :local:
   :depth: 1

Load a sample agent
-------------------

The **Getting started** guide picks a sample for you and loads it into a
project of its own.

#. Click the compass icon in the top bar, then **Start a new guide**.

   .. figure:: ../_assets/getting-started-laptop/10-guide-menu.png
      :alt: The top bar of Sparkflows with the Getting started menu open, showing Start a new guide
      :width: 100%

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
   computer. On the first one, click **Load sample and start**.

   .. figure:: ../_assets/getting-started-laptop/14-guide-agent-samples.png
      :alt: Recommended agent samples for Just learning, each with a Load sample and start button
      :width: 90%

   **Browse more agent samples** below the list shows every agent sample, in
   every industry. For example, choose **All industries**, search for
   ``Marketing-Simple-Agents`` and try **WF-Campaign-Performance-Agent**,
   which answers questions about marketing campaigns by running a Polars
   workflow.

#. The sample is loaded. A checklist opens in the corner of the screen and
   follows you through the next steps.

   .. figure:: ../_assets/getting-started-laptop/15-agent-sample-ready.png
      :alt: Your sample is ready, with View it, Edit it and Run it, and the Run your first agent checklist
      :width: 90%

Run the sample agent
--------------------

#. Click **Run it**. The **Execute Agent** page opens.

#. If the agent asks for an input, such as a question, type it. Click
   **Execute**.

#. The answer appears under **Result**. The **Execution Timeline**,
   **Developer Result** and **Logs** tabs show how the agent got there: the
   model it called, the tokens it used, and each step.

   .. figure:: ../_assets/getting-started-laptop/17-agent-answer.png
      :alt: The Execute Agent page with the run Completed and the agent's answer under Result
      :width: 90%

If Sparkflows shows **Fix connections to run this agent** instead, the agent
cannot reach its LLM. Check that your connection is named ``LLM-Connection``
and that **Test Connection** works. To point the agent at another connection,
click the agent's name at the top of the page, double-click the **Agent**
node, choose your connection in **Select Connection**, then click **Save** in
the node and **Save** in the editor.

Find the samples later
----------------------

Each sample lives in its own project, named after the sample. Open it from
**Projects**. To load samples in bulk, see
:doc:`/installation/operations/load-sample-projects`.

Next: your first agent
----------------------

:doc:`/getting-started-on-your-computer/build-first-agent`: build an agent of your own.
