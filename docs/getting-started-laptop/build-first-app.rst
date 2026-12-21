Step 5: Build Your First App
============================

On this page you build a one-page app. A business user clicks **Run**, and
the app reads a CSV file and shows its first rows. You make the workflow
first, then the app that runs it. It takes about fifteen minutes and needs
no LLM.

.. contents:: On this page
   :local:
   :depth: 1

Start an app project
--------------------

#. Click the compass icon in the top bar, then **Start a new guide**.

#. Click **Just learning**, then **App**, then **Build my own**.

#. Name the project ``My_First_App`` and click **Create project and start**.
   The project's **Workflows** page opens, with a checklist of the steps.

   .. figure:: ../_assets/getting-started-laptop/50-build-app-checklist.png
      :alt: The project's Workflows page and the Build your first app checklist
      :width: 90%

Create the workflow
-------------------

An app runs a workflow. Start from a template.

#. Click **Browse Templates**.

   .. figure:: ../_assets/getting-started-laptop/51-workflow-templates.png
      :alt: The Create Workflow From Template window with template categories and cards
      :width: 90%

#. Click **Read from CSV File**. The workflow editor opens with two nodes:
   **Read CSV** reads ``data/COMMON/housing.csv``, a sample file that comes
   with Sparkflows, and **Print First N Rows** shows its first rows.

   .. figure:: ../_assets/getting-started-laptop/52-workflow-template.png
      :alt: The workflow editor with the Read CSV node connected to the Print First N Rows node
      :width: 90%

#. Change **NAME** at the top to ``Housing-Data-Preview`` and click **Save**.

#. To check it works, click **Execute**, then **Execute** again on the page
   that opens. Both nodes turn green and the workflow shows **COMPLETED**.

   .. figure:: ../_assets/getting-started-laptop/53-workflow-run.png
      :alt: The Execute Workflow page with 2 of 2 nodes completed
      :width: 90%

Create the app
--------------

#. Open the checklist in the corner and click **Create an app**. The
   **Create Analytics Application** page opens.

#. Fill in:

   * **Name**: ``Housing-Data-App``
   * **Description**: ``Shows the first rows of the sample housing data``
   * **Execution type**: **Workflow**
   * **Workflow**: ``Housing-Data-Preview``

   .. figure:: ../_assets/getting-started-laptop/54-create-app.png
      :alt: The Create Analytics Application form filled in, with the Housing-Data-Preview workflow selected
      :width: 90%

#. Click **Save**.

Add a page that runs the workflow
---------------------------------

Each page of an app is a **stage**.

#. Under **Stages**, click the **+** icon (**Add Stage**).

#. Set **Stage Type** to **Run**, **Stage Name** to ``Preview Data``, and
   click **Add**.

   .. figure:: ../_assets/getting-started-laptop/55-add-stage.png
      :alt: The Add Stage window with Stage Type Run and Stage Name Preview Data
      :width: 90%

#. On the **Preview Data** card, click the **Edit** icon to open the page
   builder. A short tour explains it; close it when you are done.

#. Drag **Button** from the left panel onto the page. In the window that
   opens, set:

   * **Label**: ``Run``
   * **Action**: **Event**
   * **Button Event**: ``execute``. This event runs the app's workflow.

   .. figure:: ../_assets/getting-started-laptop/56-run-button.png
      :alt: The Button Component window with Label Run, Action Event and Button Event execute
      :width: 90%

#. Click **Save** in the window, then **Done** at the top of the page
   builder.

Try the app
-----------

#. On the app's page, click **Run** next to **Save**. The app opens the way
   business users see it.

#. Click **Run** on the **Preview Data** page. After a few seconds the app
   shows the first rows of the housing data, and the message
   **Successfully finished executing the workflow**.

   .. figure:: ../_assets/getting-started-laptop/57-app-result.png
      :alt: The Housing-Data-App showing a table of housing data and a success message
      :width: 90%

Add inputs to the app
---------------------

Add inputs (text fields, drop-downs, file upload) to the page, and the
**execute** event passes their values to the workflow. To learn more:

* :doc:`/user-guide/web-app/creating-anlaytics-app`
* :doc:`/user-guide/web-app/adding-stages/run`
* :doc:`/user-guide/web-app/reference`, the list of button events

You have finished the getting started guide.
