Parameters Stage
================

On a Parameters stage, people choose the values that your workflow uses, for
example a region or a date.

On this page you build the stage below. People tick one or more regions and
choose a sales channel.

.. figure:: ../../../_assets/web-app/stage-parameters/parameters-stage.png
   :alt: The finished stage in the page builder: check boxes for the regions on the left, a list for the sales channel on the right, and the buttons Back and Next
   :width: 100%

Before you start
----------------

* **Your app has a Parameters stage.** If not, :doc:`add one
  </user-guide/web-app/adding-stages/add-stages>`.

Step 1: Open the page builder
-----------------------------

#. Open the project and click **Applications** in the left menu. On the app's
   card, click the three dots, then **Edit**.

#. On the Parameters stage, click **Edit**, the third icon.

   .. figure:: ../../../_assets/web-app/stage-parameters/edit-stage-button.png
      :alt: The card of the Choose Filters stage with its row of icons, where the third one is Edit
      :width: 45%

#. Drag **Columns** onto the page and click **Save** in its settings. Now the
   page has two columns.

   .. figure:: ../../../_assets/web-app/stage-upload/columns.png
      :alt: The settings of Columns with two rows, each with the size md and the width 6
      :width: 100%

Step 2: Add check boxes
-----------------------

With check boxes, people can choose more than one value.

#. Drag **Select Boxes** into the left column.

   .. figure:: ../../../_assets/web-app/stage-parameters/move-select-box.png
      :alt: Select Boxes is dragged from the list on the left into the left column
      :width: 100%

#. On the **Display** tab, type a **Label**, for example ``Select Regions``.
   People see it above the check boxes.

   .. figure:: ../../../_assets/web-app/stage-parameters/regions-label.png
      :alt: The Display tab of Select Boxes with the label Select Regions
      :width: 100%

#. On the **Data** tab, add one row for each choice under **Values**. **Label**
   is what people see. **Value** is what the workflow gets. For more space, click
   **Hide preview** first.

   .. figure:: ../../../_assets/web-app/stage-parameters/data-tab.png
      :alt: The Data tab of Select Boxes with one row for each region
      :width: 100%

   .. note::

      When you type a label, the app fills in the value in small letters, for
      example ``asia``. Change it so that it is written exactly as in your data,
      for example ``Asia``.

#. Open the **API** tab and look at the **Property Name**. The app makes it from
   the label, here ``selectRegions``. The workflow gets the choice under this name.

   .. figure:: ../../../_assets/web-app/stage-parameters/api-tab.png
      :alt: The API tab of Select Boxes with the property name selectRegions
      :width: 100%

#. Click **Save**.

Step 3: Add a list
------------------

From a list, people choose one value.

#. Drag **Select** into the right column.

#. On the **Display** tab, type a **Label**, for example ``Sales Channel``.

   .. figure:: ../../../_assets/web-app/stage-parameters/channel-label.png
      :alt: The Display tab of Select with the label Sales Channel
      :width: 100%

#. On the **Data** tab, add one row for each choice under **Data Source
   Values**.

   .. figure:: ../../../_assets/web-app/stage-parameters/select-values.png
      :alt: The Data tab of Select with the values Online and Offline
      :width: 100%

#. Click **Save**. The **Property Name** is ``salesChannel``.

Step 4: Add the buttons
-----------------------

#. Drag **Navigation Buttons** below the columns. It is under **Templates**. The
   buttons **Back** and **Next** are in it already. Click **Save**.

#. To check a button, point at it and click the gear icon. The **Button Event** of
   **Back** is ``back``.

   .. figure:: ../../../_assets/web-app/stage-parameters/back-button.png
      :alt: The settings of the Back button with the action Event and the button event back
      :width: 100%

   The **Button Event** of **Next** is ``next``.

   .. figure:: ../../../_assets/web-app/stage-upload/next-button.png
      :alt: The settings of the Next button with the action Event and the button event next
      :width: 100%

Step 5: Save the stage
----------------------

#. Click **Done** at the top right. This saves the page and takes you back to the
   app.

Use the values in your workflow
-------------------------------

The workflow gets one parameter for each field. It has the field's **Property
Name**. To use it in a node, write the name between ``${`` and ``}``. This SQL
uses both fields of the example:

.. code-block:: sql

   select product, sum(profit) as profit
   from fire_temp_table
   where array_contains(split('${selectRegions}', ','), region)
     and sales_channel = '${salesChannel}'
   group by product

If people tick several boxes, the workflow gets all values with commas between
them, for example ``Asia,Europe``. If they leave a field empty, the workflow does
not get the parameter.

Other fields you can use
------------------------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Part
     - Use it for
   * - **Text Field**
     - A short text, such as a name.
   * - **Number**
     - A number, such as a limit.
   * - **Date / Time**
     - A date, a time or both.
   * - **Checkbox**
     - A yes or no question.
   * - **Radio**
     - One choice from a few that people see at once.
