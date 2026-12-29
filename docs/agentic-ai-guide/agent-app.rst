Build an App for Your Agent
===========================

An app gives people a simple page to run your agent. They fill in a form, click
a button and follow the run. They don't see the agent's settings, and you don't
write any code.

On this page you create the app, connect it to your agent and run it. The
pictures show one example from start to end: an app that writes replies to
refund requests. The steps are the same for any agent.

.. tip::

   Build an app when people do the same task each time, such as answering a
   refund request. If they want to ask questions in their own words, :doc:`turn
   the agent into a chatbot </agentic-ai-guide/quick-start/agent-chatbot>`
   instead.

The agent in this example
-------------------------

The app runs an agent called **Refund-Reply-Agent**. The agent reads what the
customer wants, writes a reply, and waits until a person approves it.

.. figure:: ../_assets/agentic-ai-guide/agent-app/agent-steps.png
   :alt: The agent's steps on the canvas: Input, Draft reply and Approve the reply, then Approved reply on the A side and Not approved on the R side
   :width: 100%

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Step
     - What it does
   * - **1. Input**
     - Takes the refund request that people type in the app. This input is named
       ``refund_request``.
   * - **2. Draft reply**
     - An **Agent** node. It reads the request and writes the reply.
   * - **3. Approve the reply**
     - An **Approval** node. It shows the reply to a person and waits.
   * - **4. Approved reply**
     - An **Output** node. It returns the reply after **Approve** (**A**).
   * - **5. Not approved**
     - An **Output** node. It returns the reply after **Reject** (**R**).

Do you have your own agent? Then go to `Before you start`_. To build this one:

#. On the project's **Agents** page, click **Create Agents**, then **Agent
   Orchestration**. Type ``Refund-Reply-Agent`` in **Name** at the top.

#. Drag **Input**, **Agent**, **Approval** and two **Output** nodes onto the
   canvas. Connect them as in the picture. **A** goes to the first **Output**
   node and **R** to the second one.

#. Double-click each node and fill it in. To rename a node, click the pencil next
   to its name. Click **Save** in each window.

   * **Input**: click **Add input**. Type ``refund_request`` in **Name** and an
     example request in **Value**.
   * **Draft reply**: on **LLM Configuration**, choose your connection in
     **Select Connection**. On **Agent Instruction**, type this in **Agent
     Instructions**:

     .. code-block:: text

        Read the request in refund_request and write a short,
        polite reply to the customer, 3 to 4 sentences long. Say
        that we will refund the second payment within 5 business
        days. Start with Hello, and sign it as the Support Team.
        Reply with the letter only: no headings, no notes, no
        other text.

   * **Approve the reply**: type ``Approve this reply`` in **Title** and
     ``${2.analysis}`` in **Prompt to Approver**. This shows the reply to the
     person who approves it. The ``2`` is the number on the **Draft reply** node.

     .. figure:: ../_assets/agentic-ai-guide/agent-app/approval-step.png
        :alt: The settings of Approve the reply, with the title Approve this reply and the text that shows the reply in Prompt to Approver
        :width: 100%

   * **Approved reply**: click **+**. Type ``reply`` in **Name this output** and
     choose ``2:Draft reply`` in **Take it from which node**.
   * **Not approved**: do the same, with the name ``rejected_reply``.

#. Click **Save** at the top, then **Execute**. On the next page, click
   **Execute** again. The agent writes a reply and waits. Click **Approve** to
   finish the run.

Before you start
----------------

* **Your agent works.** Run it once and check the answer. No agent yet? Build the
  one above, or :doc:`your first agent
  </agentic-ai-guide/quick-start/first-agent>`.
* **You know the agent's ID.** It is the number in the **ID** column of the
  project's **Agents** page.
* **You know the names of the agent's inputs.** The app needs them to send what
  people type to the right place.

.. list-table::
   :header-rows: 1
   :widths: 45 55

   * - Your agent
     - Input name
   * - Was built in **Agent Studio**
     - ``userQuery``. This is the text you type in **Query**.
   * - Starts with an **Input** node
     - The names in the **Input** node, for example ``refund_request``.
   * - Starts with a **Trigger** node
     - ``userQuery``

Step 1: Create the app
----------------------

#. Open your project. In the left menu, under **INTELLIGENCE & APPS**, click
   **Applications**.

#. Click **Create Application**. If the project already has apps, the button is
   called **Create**.

#. Fill in the form:

   * **Name**: for example ``Refund-Reply-App``. Use letters, numbers, ``-`` or
     ``_`` instead of spaces.
   * **Description**: what the app does.
   * **Category**: the group the app is listed under, for example ``Support``.
   * **Execution type**: choose **Agent**. The **Agent** list appears.
   * **Agent**: choose your agent.

   Leave the other fields as they are.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/app-form.png
      :alt: The form for a new app, with Execution type set to Agent and Refund-Reply-Agent chosen in the Agent list
      :width: 100%

#. Click **Save**. The page changes to **Edit Analytics Application**.

Step 2: Add a form for the agent's inputs
-----------------------------------------

#. Under **Stages**, click the green **+** icon on the right. A stage is one
   page of your app.

#. Set **Stage Type** to **Parameters** and type a **Stage Name**. People see
   this name as a tab at the top of the app. Click **Add**.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/add-stage.png
      :alt: The Add Stage window with Stage Type Parameters and Stage Name Refund Request
      :width: 60%

#. On the new card, click **Edit**, the third icon. The page builder opens.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/stage-card.png
      :alt: The Refund Request card with its row of icons, where the third one is Edit
      :width: 50%

#. Drag a field from the left onto the page. Add one field for each input of
   your agent. The agent in this example has one input, so it needs one **Text
   Area**.

   * **Text Field** for a short text, such as an order number.
   * **Text Area** for a longer text, such as a request or an email.
   * **Select** for a choice from a list.

#. The field's settings open. On the **Display** tab, type the **Label** that
   people see above the field, for example ``Refund request``.

#. On the **API** tab, type the name of the agent's input in **Property Name**.
   The two names must be exactly the same, or the agent does not get the text.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/text-area-api.png
      :alt: The API tab of a Text Area with Property Name set to refund_request, the name of the agent's input
      :width: 100%

#. Click **Save**.

Step 3: Add the button that runs the agent
------------------------------------------

The button comes with a widget called **Agent Run Panel**. It starts the agent
and shows people how the run is going.

#. In **Search field(s)** at the top left, type ``agent``. Drag **Agent Run
   Panel** onto the page, under your fields.

   .. figure:: ../_assets/getting-started-laptop/68-agent-run-panel.png
      :alt: The search box with agent typed in and Agent Run Panel under Templates
      :width: 35%

#. On the **Display** tab, fill in:

   * **Title**: the heading of the panel, for example ``Reply to the customer``.
   * **Run Button**: the text on the button, for example ``Write reply``.
   * **Run Again Button**: the text on the button after the first run, for
     example ``Write again``.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/agent-run-settings.png
      :alt: The Agent Run Panel settings with a title and the text of the two buttons filled in
      :width: 70%

#. Under **Agents**, type a **Label**, for example ``Refund reply``, and the
   **Agent Id**. The label is the name people see while the agent runs. If the
   columns are too narrow, click **Hide preview**. To run several agents with one
   click, use **Add Another**.

#. Keep **Send the Page's Fields as Inputs** ticked. In **Fields Needed Before a
   Run**, type the property names of the fields that people must fill in, with
   commas between them. Here it is only ``refund_request``.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/agent-run-agents.png
      :alt: The Agents row with Label Refund reply and Agent Id 216, and refund_request as the field needed before a run
      :width: 100%

#. Click **Save**. Then save the rest: **Save** at the top right of the page
   builder, **Done**, and **Save** on **Edit Analytics Application**.

Step 4: Run the app
-------------------

#. On **Edit Analytics Application**, click **Run**. To open the app another
   time, go to the project's **Applications** page and click the app's name.

#. Type a refund request and click **Write reply**. The panel shows the step the
   agent is on and how long it has been running. Click **Cancel** to stop it.

#. When the reply is ready, the panel shows **Waiting for you**. Read the reply
   and click **Approve** or **Reject**. You can add a comment.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/approval-in-app.png
      :alt: The app showing Waiting for you, the reply that the agent wrote, a comment box, and the Approve and Reject buttons
      :width: 100%

#. The panel then shows **Done**, whichever button you clicked. To write another
   reply, change the request and click **Write again**.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/app-done.png
      :alt: The app after the run, with Refund reply marked Done and the Write again button
      :width: 100%

.. note::

   An agent without an approval step goes straight to **Done**. If an agent asks
   a question, the panel shows it with a box: type your answer and click
   **Send**.

See the agent's answer
----------------------

Every answer is saved with its run, so you can read it again later:

#. In the project's left menu, click **Agents**, then the **Executions** tab. The
   newest run is at the top.

#. Click the eye icon on the run and scroll down to **Result**. The heading is
   the name of the agent's last step. Here you see **Approved reply** or **Not
   approved**.

   .. figure:: ../_assets/agentic-ai-guide/agent-app/run-result.png
      :alt: A finished run with the heading Approved reply and the reply to the customer
      :width: 100%

.. tip::

   People can read the reply in this app because the approval step shows it.
   Without an approval step, the app shows only **Done**, and the answer is under
   **Executions**. Do you want people to read the answer in the app? Add an
   approval step like the one in `The agent in this example`_. See
   :doc:`/agentic-ai-guide/safety-guardrails/human-in-the-loop`.

Share the app
-------------

#. :doc:`Share the project </installation/security/user-groups/sharing-projects>`
   with your colleagues' group. Give the group **Application Read**,
   **Application Execute**, **Agent Read** and **Agent Execute**.

#. Tell them where to find the app: click **Agents** in the top bar, open the
   **Applications** tab and click the app's card.

.. caution::

   People can now start everything the agent is allowed to do. Check its tools
   before you share the app. See
   :doc:`/agentic-ai-guide/safety-guardrails/security-guardrails`.

If something does not work
--------------------------

.. list-table::
   :header-rows: 1
   :widths: 42 58

   * - What you see
     - What to do
   * - **Applications** is not in the left menu
     - Apps are turned off. Ask an administrator to turn on **Enable Analytics
       Apps** under **Administration → Configurations → Module**.
   * - *Fill in ... first*
     - A field that the agent needs is empty. Fill it in and click the button
       again.
   * - *The agents run when the app is opened, not in the builder*
     - You clicked the button in the page builder. Save the page, then click
       **Run** on **Edit Analytics Application**.
   * - *Set an agent on every lane of this panel*
     - **Agent Id** is empty. Open the panel's settings and type the agent's ID.
   * - The agent does not use what people typed
     - The field's **Property Name** and the agent's input name are different.
       Make them the same.
   * - The panel shows **Failed**
     - The reason is next to it. To see every step, open the run under
       **Agents → Executions**.
   * - A colleague cannot open the app
     - Check the four permissions under `Share the app`_. Their role also needs
       ``apps.execute``. See :doc:`roles and permissions
       </installation/security/user-groups/user-group-roles-permissions>`.

What to do next
---------------

.. list-table::
   :header-rows: 1
   :widths: 55 45

   * - You want to
     - Go to
   * - Build another app step by step, with every value to type
     - :doc:`Build Your First App </getting-started-on-your-computer/build-first-app>`
   * - Add more fields and pages
     - :doc:`App Builder </user-guide/web-app/index>`
   * - Ask a person before the agent does something important
     - :doc:`/agentic-ai-guide/safety-guardrails/human-in-the-loop`
   * - Follow runs and costs
     - :doc:`Monitoring </agentic-ai-guide/deploy-monitor/monitor-govern>`
