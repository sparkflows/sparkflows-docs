Step 5: Build Your First App
============================

On this page you build an app on top of the **Expense-Review-Flow** agent
workflow from :doc:`/getting-started-laptop/build-first-agent`. Employees type
an expense into the app, click a button, and the agent replies with
APPROVED, NEEDS APPROVAL or REJECTED. They never see the agent itself.

You build the app with the app builder, from fields and buttons, with no code.
The app has one page with:

* a text box where the employee describes the expense, and
* a **Check expense** button that sends the text to the agent.

.. contents:: On this page
   :local:
   :depth: 1

Open the project's apps
-----------------------

#. Open **My-first-project** from **Projects**. The address in your browser
   ends with ``project-overview/`` and a number, for example
   ``project-overview/5``. That number is your project's number.

#. Go to ``http://localhost:8080/#/project-dashboard/project-app/5``, using
   your project's number instead of ``5``. The project's **Analytics Apps**
   page opens. It is empty until you create an app.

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
   * **Execution type**: ``Agent``. This tells the app that its buttons run
     an agent. An **Agent** list appears next to **Project**.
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
   The fields and buttons you can add are on the left, under **General**.
   If a tip about the page builder opens, close it.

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

Add a button that runs the agent
--------------------------------

#. Drag **Button** from the left onto the page, under the text area. Its
   settings window opens.

#. On the **Display** tab:

   * **Label**: ``Check expense``. This is the text on the button.
   * **Action**: ``Event``.
   * **Button Event**: type ``execute``.

   .. figure:: ../_assets/getting-started-laptop/68-button-settings.png
      :alt: The Button settings with Label Check expense, Action Event and Button Event execute, with the help for the execute event below it
      :width: 90%

   The help under **Button Event** explains what ``execute`` does. In an
   Agent app, it runs the app's agent, **Expense-Review-Flow**, with the
   page's fields as its inputs. You don't need to fill in the settings it
   lists.

#. Click **Save** in the settings window. The page now has the field and the
   button.

   .. figure:: ../_assets/getting-started-laptop/69-stage-done.png
      :alt: The page builder showing the Expense to check field and the Check expense button
      :width: 90%

   To change a field or button later, point at it on the page and click the
   gear icon that appears at its top right.

#. Click **Save** at the top right of the page builder to save the page, then
   **Done** to go back to **Edit Analytics Application**. Click **Save**
   there too.

Run the app
-----------

#. On **Edit Analytics Application**, click **Run**. The app opens the way
   employees see it, on its **Check Expense** tab, with the example filled
   in.

   .. figure:: ../_assets/getting-started-laptop/70-app-run.png
      :alt: Expense-Check-App running, with the Expense to check field and the Check expense button
      :width: 90%

#. Keep the example or type another expense, and click **Check expense**.
   After a few seconds the agent's decision appears below the page, for
   example ``APPROVED`` with the rule it used.

#. Try ``Business-class flight for a 3-hour trip, receipt attached.`` to see
   another decision.

Employees open the app from the project's **Analytics Apps** page: the eye
icon on the app's card opens it, and **Run** starts it. To learn more about
apps, see :doc:`/user-guide/web-app/running-analytics-app`.
