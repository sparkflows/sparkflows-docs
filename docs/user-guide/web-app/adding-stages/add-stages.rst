Adding Stages
=============

A stage is one page of your app. People fill in the first page, click **Next**
and come to the second one. On this page you add the stages. They are empty at
first. After that you put fields and buttons on each one.

There are three types of stages:

.. list-table::
   :header-rows: 1
   :widths: 20 50 30

   * - Stage type
     - What people do on it
     - How to build it
   * - **Upload**
     - They upload a file.
     - :doc:`/user-guide/web-app/adding-stages/upload`
   * - **Parameters**
     - They choose values, for example a region or a date.
     - :doc:`/user-guide/web-app/adding-stages/parameters`
   * - **Run**
     - They run the app and read the result.
     - :doc:`/user-guide/web-app/adding-stages/run`

You don't need all three. An app can also have several stages of the same type.

Step 1: Open the app
--------------------

Did you just create the app? Then you are already on the right page. If not:

#. Open the project. In the left menu, click **Applications**.

#. On the app's card, click the three dots, then **Edit**.

Step 2: Add the stages
----------------------

#. Under **Stages**, click the green **+** icon on the right.

   .. figure:: ../../../_assets/web-app/add-stages/add-stage.png
      :alt: The Stages part of an app without stages, with the green plus icon on the right
      :width: 100%

#. The **Add Stage** window opens. Choose the **Stage Type** and type a **Stage Name**. People see the name as a
   tab at the top of the app. Leave **Condition** empty for now.

   .. figure:: ../../../_assets/web-app/add-stages/enter-fields.png
      :alt: The Add Stage window with the stage type Upload and the stage name Upload Data
      :width: 60%

#. Click **Add**. Do the same for the other pages of your app.

   The example app has three stages: **Upload Data**, **Choose Filters** and
   **Results**.

   .. figure:: ../../../_assets/web-app/add-stages/save-stage.png
      :alt: Three stages next to each other: Upload Data, Choose Filters and Results
      :width: 100%

#. To change the order, drag a stage to another place.

#. Click **Save** at the top.

Change a stage
--------------

Every stage has a row of icons. Point at an icon to see its name.

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Icon
     - What it does
   * - **Preview**
     - Shows the page as people see it.
   * - **Edit Stage**
     - Changes the name, the condition and the icon of the stage.
   * - **Edit**
     - Opens the page builder. Here you add fields and buttons to the page.
   * - **Copy**
     - Copies the stage, so you can use it again. Click **Import Stage** at the
       top right, in this app or another one, paste the text and click
       **Import**.
   * - **Remove**
     - Deletes the stage.
   * - **Change Workflow**
     - Only on **Run** stages. Use it to run another workflow on this page than the
       one you chose for the app.

Show a stage only when it is needed
-----------------------------------

With a condition, people see a stage only if they gave a certain answer before.
To add one, click **Edit Stage** and type it in **Condition**. It has three
parts:

* The **Property Name** of a field on an earlier page. You find it on the **API**
  tab of the field's settings.
* ``=`` (is) or ``!=`` (is not).
* The answer, in single quotes.

.. list-table::
   :header-rows: 1
   :widths: 50 50

   * - Condition
     - People see the stage if they chose
   * - ``region = 'North'``
     - North
   * - ``region != 'North'``
     - Anything but North
   * - ``region = 'North' && product = 'Laptop'``
     - North and also Laptop
   * - ``region = 'North' || region = 'South'``
     - North or South

.. note::

   The first stage is always shown. For every answer there must be a stage that
   can come next. If there is none, people see *No stage found*. The easiest way
   is to leave the condition of the last stage empty.
