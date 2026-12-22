Step 6: Build Your First App
============================

On this page you build an app on top of the **Expense-Review-Flow** agent
workflow from :doc:`/getting-started-on-your-computer/build-first-agent`.
Employees type an expense into the app and click **Check expense**. The app
runs the agent, which decides APPROVED, NEEDS APPROVAL or REJECTED.

You build the app with the app builder, from ready-made fields, with no code.
The app has one page with:

* a text box where the employee describes the expense, and
* an **Agent Run Panel** that runs the agent with that text and shows its
  progress.

.. contents:: On this page
   :local:
   :depth: 1

Open the project's apps
-----------------------

#. Click **Projects** in the top bar and open **My-first-project**.

#. In the project's left menu, under **INTELLIGENCE & APPS**, click
   **Applications**.

   .. figure:: ../_assets/getting-started-laptop/59-project-applications.png
      :alt: The left menu of My-first-project with Applications under INTELLIGENCE & APPS
      :width: 30%

   The project's **Analytics Apps** page opens. It is empty until you create
   an app.

   .. figure:: ../_assets/getting-started-laptop/60-apps-page.png
      :alt: The project's Analytics Apps page saying Build your first Analytics App, with Start from Blank, Import App and the Create Application button
      :width: 80%

Create the app
--------------

#. Click **Create Application**. If the project already has apps, the button
   is called **Create** and is at the top right.

#. Fill in the form:

   * **Name**: ``Expense-Check-App``. Use letters, numbers, ``-`` or ``_``
     instead of spaces.
   * **Description**: ``Checks an expense claim against the company expense
     policy.``
   * **Category**: ``Finance``. Apps are grouped by category on the
     **Analytics Apps** page.
   * **Execution type**: ``Agent``. This tells the app that it runs an agent.
     An **Agent** list appears next to **Project**.
   * **Agent**: ``Expense-Review-Flow``. The list shows the agents of the
     project.

   Leave the other fields as they are.

   .. figure:: ../_assets/getting-started-laptop/61-app-form-agent.png
      :alt: The Create Analytics Application form with name Expense-Check-App, category Finance, Execution type Agent and Agent Expense-Review-Flow
      :width: 90%

#. Click **Save**. The page title changes to **Edit Analytics
   Application**. You add the app's pages here.

Add a page
----------

An app is made of **stages**. Each stage is one page of the app, shown as a
tab when the app runs.

#. Under **Stages**, click the green **+** icon on the right.

#. In **Add Stage**, fill in:

   * **Stage Type**: ``Parameters``. This is a page where users fill in
     values.
   * **Stage Name**: ``Check Expense``. This is the name of the tab.

   Click **Add**.

   .. figure:: ../_assets/getting-started-laptop/62-add-stage.png
      :alt: The Add Stage dialog with Stage Type Parameters and Stage Name Check Expense
      :width: 50%

#. A **Check Expense** card appears under **Stages**. Its icons are, from
   left to right: **Preview**, rename, **Edit**, copy and remove. Click
   **Edit**, the third icon, to open the page builder.

   .. figure:: ../_assets/getting-started-laptop/63-stage-card.png
      :alt: The Check Expense stage card with the Preview, rename, Edit, copy and remove icons
      :width: 50%

#. The page builder opens. The page is on the right, and is empty for now.
   The fields you can add are on the left, under **General**. If a tip about
   the page builder opens, close it.

   .. figure:: ../_assets/getting-started-laptop/64-page-builder.png
      :alt: The list of fields and buttons under General in the page builder, from Text Field to Button
      :width: 25%

Add a field for the expense
---------------------------

#. Drag **Text Area** from the left onto the page. Its settings window opens,
   with a **Preview** of the field on the right.

#. On the **Display** tab:

   * **Label**: ``Expense to check``. This is the text above the field.
   * **Placeholder**: ``Describe the expense, for example: Hotel for 2 nights
     at 180 per night, receipt attached.`` This hint shows when the field is
     empty.

   .. figure:: ../_assets/getting-started-laptop/65-text-area-display.png
      :alt: The Text Area settings on the Display tab with Label Expense to check and the placeholder, and the preview on the right
      :width: 90%

#. On the **Data** tab, set **Default Value** to ``Hotel for 2 nights at 180
   per night, receipt attached.`` The app opens with this example filled in.

   .. figure:: ../_assets/getting-started-laptop/66-text-area-data.png
      :alt: The Text Area settings on the Data tab with the default value filled in
      :width: 90%

#. On the **API** tab, set **Property Name** to ``expense_request``.

   .. figure:: ../_assets/getting-started-laptop/67-text-area-api.png
      :alt: The Text Area settings on the API tab with Property Name expense_request
      :width: 90%

   The property name links the field to the agent. ``expense_request`` is the
   name of the input on the agent's **Input** node, so whatever the employee
   types in this field becomes the agent's input. If the names don't match,
   the agent does not get the employee's text.

#. Click **Save** in the settings window. The field appears on the page.

Add an Agent Run Panel
----------------------

The **Agent Run Panel** has a button that runs one or more agents, and it
shows each run's progress on the page. It sends the page's fields to the
agents as their inputs.

#. In **Search field(s)** at the top left of the page builder, type
   ``agent``. **Agent Run Panel** appears under **Templates**.

   .. figure:: ../_assets/getting-started-laptop/68-agent-run-panel.png
      :alt: The page builder search box with agent typed in and Agent Run Panel under Templates
      :width: 35%

#. Drag **Agent Run Panel** onto the page, under the text area. Its settings
   window opens.

#. On the **Display** tab, fill in:

   * **Title**: ``Check the expense``. This is the heading of the panel.
   * **Run Button**: ``Check expense``. This is the button that runs the
     agent.
   * **Run Again Button**: ``Check again``. The button shows this text after a
     run.

   Leave **Label** as it is. The page builder shows it above the panel, but
   the running app doesn't.

   .. figure:: ../_assets/getting-started-laptop/68a-agent-run-settings.png
      :alt: The Agent Run Panel settings on the Display tab with Title Check the expense, Run Button Check expense and Run Again Button Check again
      :width: 70%

#. Under **Agents**, fill in the row:

   * **Label**: ``Expense review``. The panel shows this name while the agent
     runs.
   * **Agent Id**: the ID of **Expense-Review-Flow**, for example ``21``. You
     find it in the **ID** column of the project's **Agents** page.

   Leave **Inputs**, **Save Outputs** and **Select From the Result** empty.
   The grey text in them is only an example.

#. Keep **Send the Page's Fields as Inputs** ticked. The panel then sends the
   text area to the agent as ``expense_request``.

#. Set **Fields Needed Before a Run** to ``expense_request``. If the field is
   empty, the panel asks for it instead of running the agent.

   .. figure:: ../_assets/getting-started-laptop/68b-agent-run-agents.png
      :alt: The Agents row with Label Expense review and Agent Id 21, Send the Page's Fields as Inputs ticked and Fields Needed Before a Run set to expense_request
      :width: 90%

#. Click **Save** in the settings window. The page now has the field and the
   panel.

   .. figure:: ../_assets/getting-started-laptop/69-stage-done.png
      :alt: The page builder showing the Expense to check field and the Agent Run Panel with its Check expense button
      :width: 90%

   To change a field or the panel later, point at it on the page and click
   the gear icon that appears at its top right.

#. Click **Save** at the top right of the page builder to save the page, then
   **Done** to go back to **Edit Analytics Application**. Click **Save**
   there too.

Run the app
-----------

#. On **Edit Analytics Application**, click **Run**. The app opens the way
   employees see it, on its **Check Expense** tab, with the example filled
   in.

#. Keep the example or type another expense, and click **Check expense**.
   The panel shows **Expense review** working, with a progress bar and a
   **Cancel** button. After a few seconds it shows **Done**, and the button
   changes to **Check again**.

   .. figure:: ../_assets/getting-started-laptop/70-app-run.png
      :alt: Expense-Check-App after a run, with the Expense review lane marked Done in 4s and the Check again button
      :width: 90%

#. Type ``Business-class flight for a 3-hour trip, receipt attached.`` and
   click **Check again** to run the agent on another expense.

Read the agent's decision
-------------------------

The panel shows each run's progress. The agent's decision is saved with the
run:

#. In the project's left menu, click **Agents**, then the **Executions** tab.
   Each click on **Check expense** or **Check again** added a run of
   **Expense-Review-Flow**, the newest at the top.

#. Click the eye icon on a run. The decision and the rule the agent used are
   under **Result**.

   .. figure:: ../_assets/getting-started-laptop/71-app-run-result.png
      :alt: A completed run of Expense-Review-Flow with the result APPROVED and the reason that the hotel cost is within the policy limit
      :width: 90%

Employees open the app from **Agents** in the top bar: on the
**Applications** tab, click the app's card, and the app opens in a window. To
learn more about apps, see :doc:`/user-guide/web-app/running-analytics-app`.
