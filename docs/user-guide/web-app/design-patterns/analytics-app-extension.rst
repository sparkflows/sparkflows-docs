Nested Notebooks Execution
==========================

An application can have more than one **Run** stage. Each Run stage can start its
own workflow or notebook. A notebook can also hand its results to the next page,
where people check or change them before the next run.

The example on this page has four stages:

.. list-table::
   :header-rows: 1
   :widths: 30 20 50

   * - Stage
     - Type
     - What happens
   * - Choose Product
     - Parameters
     - People fill in the first values.
   * - Find Markets
     - Run
     - The first notebook runs and returns new values.
   * - Choose Market
     - Parameters
     - People check or change the returned values.
   * - Show Report
     - Run
     - The second notebook runs with these values.

Before you start
----------------

* **Your app has its stages.** See :doc:`how to add stages
  </user-guide/web-app/adding-stages/add-stages>`.
* **You have a workflow or notebook for each Run stage.**

Step 1: Choose what each Run stage starts
-----------------------------------------

A Run stage starts the workflow or notebook that you chose for the whole app. To
use another one for a stage:

#. Open your app for editing.

#. On the Run stage, click the first icon, **Change Workflow**. For a notebook app
   it is **Change Notebook**.

   .. figure:: ../../../_assets/web-app/nested-notebook/change-wf.png
      :alt: The four stages of the app. The Run stages have the Change Workflow icon first
      :width: 100%

#. Choose the workflow or notebook from the list.

   .. figure:: ../../../_assets/web-app/nested-notebook/change-wf-dialog.png
      :alt: The Change Workflow window with the workflow Market-Report chosen
      :width: 70%

#. Click **Update**. The app is saved.

Step 2: Lock the Next button until the run ends
-----------------------------------------------

On the first Run stage, people should go on only after the run has ended.

#. Open the page builder of the first Run stage and add a **Button**.

#. On the **Display** tab, type ``Next`` in **Label**. Set **Action** to **Event**
   and type ``next`` in **Button Event**.

#. On the same tab, tick **Disabled**.

#. On the **API** tab, set **Property Name** to ``afterRun``.

   .. figure:: ../../../_assets/web-app/nested-notebook/run-button.png
      :alt: The API tab of the button with the property name afterRun, and a grey Next button in the preview
      :width: 100%

#. Click **Save**.

The button is grey at first. It turns on when the notebook has returned its
values. If your notebook or workflow returns no values, use ``next`` as the
**Property Name**. The button then turns on when the run ends.

Step 3: Return values from the notebook
---------------------------------------

In the first notebook, make a list of the values and send it to the app:

.. code-block:: python

   parameters = [("select", "Select country", "INDIA, USA")]
   restworkflowcontext.outParameters(9, "Parameters", parameters)

Each entry has the kind of field, its label and its choices. Only notebooks can
return values like this.

Step 4: Show the returned values on the next page
-------------------------------------------------

#. Open the page builder of the stage right after the first Run stage.

#. Add a **Field Set**.

#. On the **API** tab, set **Property Name** to ``parameters``.

   .. figure:: ../../../_assets/web-app/nested-notebook/api-setting.png
      :alt: The API tab of the Field Set with the property name parameters
      :width: 100%

#. Click **Save**. Leave the Field Set empty. The app fills it with the returned
   values.

.. note::

   * The Field Set can be on a Parameters stage or on the next Run stage. It must
     be on the page right after the first run.
   * An app can have any number of Run stages.

Step 5: Run the app
-------------------

#. Click **Run** on the app. Fill in the first page and click **Next**.

   .. figure:: ../../../_assets/web-app/nested-notebook/first-stage.png
      :alt: The first page of the app with the fields Product and Industry and a Next button
      :width: 100%

#. On the first Run stage, click **Run**. The **Next** button is still grey.

   .. figure:: ../../../_assets/web-app/nested-notebook/run-1.png
      :alt: The first Run stage with a Run button and a grey Next button
      :width: 100%

#. When the notebook is done, the returned values appear under **Parameters**. Which
   values you see depends on your notebook. You can only read them here.

   .. figure:: ../../../_assets/web-app/nested-notebook/execute-parameter.png
      :alt: The returned values in the results of the first run, shown in grey
      :width: 80%

#. Click **Next**. The same values are on the next page. Here you can change them.

   .. figure:: ../../../_assets/web-app/nested-notebook/execute-parameter-2.png
      :alt: The second parameters page with the returned values, ready to change
      :width: 80%

#. Click **Next** again, then **Run**. The second notebook gets the values from
   the page.

   .. figure:: ../../../_assets/web-app/nested-notebook/final-execution.png
      :alt: The second Run stage with the results below it
      :width: 80%
