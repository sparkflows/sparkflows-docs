Step 6 : Create Report
======================

A report shows the results of one or more workflows on one page. In this step you make a report that shows the houses from step 5.

Open the Reports page
---------------------

#. Open your project.
#. In the left sidebar, under **Dashboards & Reports**, click **Reports**. The page lists the reports of the project.
#. Click **Create Report** and pick **Classic Report**. If the project has no reports yet, click **Build Classic Report** instead.

.. figure:: ../../_assets/tutorials/quickstart/report/reports-page.png
   :alt: The Reports page with one report and the Create Report menu open, showing Classic Report and Standard Report
   :width: 100%

Build the report
----------------

#. At the top, type a **Report Name**, such as *Housing Report*. You can also add a **Description** and a **Category**, and pick an icon with **Change Icon**.
#. On the left, **Workflows** lists the workflows of your project. Click a workflow to see its nodes.
#. Drag a node onto the canvas. The report shows the output of that node. Here we drag **Print First N Rows** from the *Housing-Analysis* workflow.
#. To add more results, drag more nodes. A report can also have more than one sheet: click the **+** next to the sheet names to add one.
#. Click **Save**.

.. figure:: ../../_assets/tutorials/quickstart/report/reports-designer.png
   :alt: The report designer with the report name filled in and the Print First N Rows node of Housing-Analysis on the canvas
   :width: 100%

View the report
---------------

Click **View**. The report shows the output from the latest run of each workflow. If a workflow has never run, its part of the report stays empty.

* **Grid Size** changes how wide each part of the report is.
* **Download** saves a table to a file.

.. figure:: ../../_assets/tutorials/quickstart/report/report.png
   :alt: The Housing Report showing the table of houses that cost more than 60,000
   :width: 100%

To open the report later, go to the Reports page and click the eye icon on its card. The pencil icon opens it in the designer again.
