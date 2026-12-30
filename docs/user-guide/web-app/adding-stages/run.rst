Run Stage
=========

On a Run stage, people start the workflow and read the result. The result shows
up below the buttons.

On this page you build the stage below. It has a title and the buttons **Back**
and **Run**.

.. figure:: ../../../_assets/web-app/run-stage/run-stage.png
   :alt: The finished stage in the page builder: the title Profit by product, and the buttons Back and Run
   :width: 100%

Before you start
----------------

* **Your app has a Run stage.** If not, :doc:`add one
  </user-guide/web-app/adding-stages/add-stages>`.

Step 1: Open the page builder
-----------------------------

#. Open the project and click **Applications** in the left menu. On the app's
   card, click the three dots, then **Edit**.

#. On the Run stage, click **Edit**. On this stage it is the fourth icon.

   .. figure:: ../../../_assets/web-app/run-stage/edit-stage.png
      :alt: The card of the Results stage with its row of icons, where the fourth one is Edit
      :width: 45%

Step 2: Add a title
-------------------

You can skip this step if you don't need a title.

#. Drag **HTML Element** onto the page.

#. On the **Display** tab, type ``h3`` in **HTML Tag**.

   .. figure:: ../../../_assets/web-app/run-stage/html-fields.png
      :alt: The settings of the HTML Element with the tag h3 and the icon on the right of Content
      :width: 100%

#. Click the icon on the right of **Content**. Open the **HTML Source** tab, type
   the title, for example ``Profit by product``, and click **Save**.

   .. figure:: ../../../_assets/web-app/run-stage/title-editor.png
      :alt: The Edit Content window on the HTML Source tab with the title Profit by product
      :width: 100%

#. Click **Save** again to close the settings.

Step 3: Add the buttons
-----------------------

#. Drag **Columns** below the title and click **Save**.

   .. figure:: ../../../_assets/web-app/stage-upload/columns.png
      :alt: The settings of Columns with two rows, each with the size md and the width 6
      :width: 100%

#. Drag **Back Button** into the left column. It is under **Templates**. Click
   **Save**.

   .. figure:: ../../../_assets/web-app/stage-parameters/back-button.png
      :alt: The settings of the Back button with the action Event and the button event back
      :width: 100%

#. Drag **Button** into the right column. On the **Display** tab, fill in:

   * **Label**: ``Run``
   * **Action**: choose **Event**. The box **Button Event** appears.
   * **Button Event**: ``execute``. This starts the workflow.

   .. figure:: ../../../_assets/web-app/run-stage/run-component.png
      :alt: The settings of the button with the label Run, the action Event and the button event execute
      :width: 100%

#. Click **Save**.

Step 4: Save the stage
----------------------

#. Click **Done** at the top right. This saves the page and takes you back to the
   app.

#. To try the app, click **Run**. See
   :doc:`/user-guide/web-app/running-analytics-app`.

Run something else on this stage
--------------------------------

The Run button starts the workflow that you chose for the app. There are two ways
to run another one:

* **For the whole stage:** on the stage's card, click **Change Workflow**, the
  first icon, and choose the workflow.
* **For one button:** open the button's settings and go to the **API** tab. Under
  **Custom Properties**, add one of these keys:

  .. list-table::
     :header-rows: 1
     :widths: 30 70

     * - Key
       - Value
     * - ``wfId``
       - The ID of a workflow
     * - ``pipelineId``
       - The ID of a pipeline
     * - ``agentId``
       - The ID of an agent
