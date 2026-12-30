Create Analytical App
=====================

An app gives people a simple page to run your workflow. They upload a file or
choose a few values, click a button and read the result. They don't have to open
the workflow, and you don't write any code.

On this page you create the app. It is empty at first. After that you :doc:`add
its pages </user-guide/web-app/adding-stages/add-stages>`, which are called
**stages**.

The pictures show one example: an app called **Sales-Analysis-App**. It runs a
workflow called **Sales-Analysis** and shows the profit of each product. The
steps are the same for any app.

.. tip::

   Do you want an app for an agent? See :doc:`Build an App for Your Agent
   </agentic-ai-guide/agent-app>`.

Before you start
----------------

* **You have a project** that you are allowed to change.
* **You have a workflow that works.** Run it once and check the result before you
  build an app for it.

Step 1: Start a new app
-----------------------

#. Sign in to Sparkflows and click **Projects** in the top bar.

#. Click the project that has your workflow. An app can only run the workflows
   of its own project.

#. In the left menu, under **INTELLIGENCE & APPS**, click **Applications**.

   .. figure:: ../../_assets/web-app/create-analytical-app/overview-page.png
      :alt: The Overview page of a project, with Applications in the left menu under INTELLIGENCE & APPS
      :width: 100%

#. Click **Create Application**. If the project already has apps, click
   **Create** at the top right instead.

   .. figure:: ../../_assets/web-app/create-analytical-app/applications-tab.png
      :alt: The Applications page of a project without apps, with the Create Application button at the bottom
      :width: 70%

Step 2: Fill in the form
------------------------

Type a **Name**, choose the **Execution type** and choose what the app runs.
These three fields are required. You can leave the others as they are.

.. figure:: ../../_assets/web-app/create-analytical-app/fields-add.png
   :alt: The form for a new app with the name Sales-Analysis-App, the execution type Workflow and the workflow Sales-Analysis
   :width: 100%

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Field
     - What to enter
   * - **Name**
     - The name of the app, for example ``Sales-Analysis-App``.
   * - **Description**
     - What the app does, in one sentence. People see it on the app's card.
   * - **Category**
     - The group that the app is listed under, for example ``Sales``.
   * - **Use Cases**
     - What people use the app for, for example ``Marketing``.
   * - **Execution type**
     - What the app runs. The choices are explained below.
   * - **Workflow**
     - The workflow that the app runs. The name of this field changes with the
       execution type. For a pipeline, for example, it is called **Pipeline**.
   * - **Layout**
     - How people move from page to page. **Tabs** shows the pages as tabs at the
       top. **Sidebar (dashboard)** shows them in a menu on the left.
   * - **Select JDBC Connection**
     - The database that the app reads from. Leave it empty if your app only runs
       a workflow.
   * - **GenAI Enabled**
     - Tick it if your app uses an AI model. Then choose the connection to the
       model.
   * - **Icon**
     - The picture on the app's card. Click **Change Icon** to choose another one.

These are the execution types:

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Execution type
     - What the app runs
   * - **Workflow**
     - One workflow of the project.
   * - **Pipeline**
     - One pipeline of the project. The app shows the results of all its
       workflows.
   * - **Agent**
     - One agent of the project. See :doc:`Build an App for Your Agent
       </agentic-ai-guide/agent-app>`.
   * - **Notebook**
     - A Databricks notebook. You see this choice only when Databricks is turned
       on. See :doc:`Apps with Databricks Notebooks
       </databricks/user-guide/integrating-with-databricks-notebook>`.
   * - **Jupyter Notebook**
     - A Jupyter notebook. You see this choice only when Jupyter is turned on. See
       :doc:`Apps with Jupyter Notebooks
       </jupyter-guide/analytical-apps/index>`.
   * - **No Workflow**
     - Nothing. Choose it for an app that only shows data from a database.

.. note::

   You can't change the execution type after you save the app. You can still
   choose another workflow.

Step 3: Save the app
--------------------

#. Click **Save**. The page changes to **Edit Analytics Application**. Now you
   can :doc:`add stages </user-guide/web-app/adding-stages/add-stages>`.

#. To see all apps of the project, click **Applications** in the project's left
   menu again. The new app is in the group that you typed in **Category**.

   .. figure:: ../../_assets/web-app/create-analytical-app/app-list.png
      :alt: The Applications page with the card of Sales-Analysis-App in the group Sales
      :width: 100%

Use these buttons on the app's card:

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Button
     - What it does
   * - The eye
     - Opens the app's details and its past runs.
   * - The play button
     - Opens the app, so you can run it. Clicking the app's name does the same.
   * - The switch
     - Turns the app on or off. While it is off, nobody can run it.
   * - The three dots
     - Opens a menu with **Edit**, **Export**, **Update by Import** and
       **Delete**.

What to do next
---------------

.. list-table::
   :header-rows: 1
   :widths: 55 45

   * - You want to
     - Go to
   * - Add pages to the app
     - :doc:`/user-guide/web-app/adding-stages/add-stages`
   * - Run the app
     - :doc:`/user-guide/web-app/running-analytics-app`
   * - Copy the app to another server
     - :doc:`/user-guide/web-app/export-import-analytics-app`
