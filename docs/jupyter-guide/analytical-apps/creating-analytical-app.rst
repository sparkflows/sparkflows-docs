Creating Analytical App
=======================

This page shows how to create an application that runs a Jupyter notebook.

Before you start
----------------

* **You have a Jupyter Notebook connection.** See :doc:`how to create one
  </jupyter-guide/analytical-apps/creating-jupyter-notebook-connection>`.
* **You know the path of your notebook.**

Step 1: Create the application
------------------------------

#. Open your project and click **Applications** on the left. Click **Create**.

#. Type a name in **Name**. Use letters and numbers.

#. Set **Execution type** to **Jupyter Notebook**. It is in the list only when
   Jupyter Notebook is turned on for your server.

#. In **Path**, type the path of the notebook, for example ``sales_report.ipynb``.

#. In **Select Jupyter Connection**, choose your connection.

#. Click **Save**.

   .. figure:: ../../_assets/jupyter/analytics-app-jupyter-run.png
      :alt: An application with the execution type Jupyter Notebook, the path of a notebook and one Run stage
      :width: 100%

Step 2: Add a Run stage
-----------------------

#. Add a stage of the type **Run**.

#. Open the page builder of the stage and drag a **Button** onto the page.

#. Type ``Run`` in **Label**. Set **Action** to **Event** and type ``execute`` in
   **Button Event**.

#. Click **Save**, then **Done** at the top right.

To add pages where people fill in values, see :doc:`Applications
</user-guide/web-app/index>`.

Step 3: Run the application
---------------------------

#. Click **Run** on the application.

#. Click your **Run** button. The notebook starts, and its results appear on the
   page.
