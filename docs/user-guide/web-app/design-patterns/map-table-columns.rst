Mapping Table Columns
=====================

Tables often name the same thing in different ways. One table calls the price of
a house ``price``, another calls it ``cost``. On this page you build an app page
where people choose a table and say which column is which. The app then sends
their choices to the notebook or workflow.

The page has these parts:

* A dropdown for the database and one for the table.
* A **Map Fields** button that opens the table, so people can match its columns.
* A hidden list with the names that people can choose from.
* A **Next** button that works only after the columns are matched.

Before you start
----------------

* **You have a Databricks connection.** The lists and the table come from it.
* **Your app has a stage for the fields.** If not, :doc:`add one
  </user-guide/web-app/adding-stages/add-stages>`.

Step 1: Add the database dropdown
---------------------------------

#. On the stage, click **Edit** to open the page builder.

#. Drag **Select** onto the page. On the **Display** tab, type ``Database`` in
   **Label**. The property name becomes ``database``.

#. On the **API** tab, click **Add Another** under **Custom Properties**. Set
   **Key** to ``query`` and **Value** to ``show databases;``.

   .. figure:: ../../../_assets/web-app/map-table-columns/SelectDB.png
      :alt: The API tab of the Database dropdown with the custom property query and the value show databases
      :width: 100%

#. Click **Save**.

The list is filled when the page opens.

Step 2: Add the table dropdown
------------------------------

#. Drag another **Select** below the first one and type ``Table`` in **Label**.

#. On the **API** tab, add a custom property with the **Key** ``query`` and the
   **Value** ``show tables in $database;``.

   .. figure:: ../../../_assets/web-app/map-table-columns/SelectTB1.png
      :alt: The API tab of the Table dropdown with the custom property query and the value show tables in $database
      :width: 100%

#. Click **Save**.

``$database`` stands for the choice in the field with the property name
``database``. The list is filled when people choose a database.

Step 3: Add a dropdown with values from the table (optional)
------------------------------------------------------------

You can also fill a dropdown with values from the chosen table. Add a **Select**
and give it a ``query`` like this one:

.. code-block:: text

   select distinct(price) from $database.$table limit 10;

.. figure:: ../../../_assets/web-app/map-table-columns/Select.png
   :alt: The API tab of the Price dropdown with its query
   :width: 100%

* The first column is the value that the app sends. If there is a second column,
  people see that one in the list.
* Without a limit, the app gets 50 rows. Write ``select`` in small letters for
  this.

Step 4: Add the Map Fields button
---------------------------------

#. Drag a **Button** onto the page and type ``Map Fields`` in **Label**.

#. Set **Action** to **Event** and type ``mapFields`` in **Button Event**.

   .. figure:: ../../../_assets/web-app/map-table-columns/MapFields1.png
      :alt: The Display tab of the Map Fields button with the action Event and the button event mapFields
      :width: 100%

#. On the **API** tab, check that **Property Name** is ``mapFields``.

#. Add a custom property with the **Key** ``query`` and the **Value**
   ``select * from $database.$table limit 10;``. The button does not work without
   a query.

   .. figure:: ../../../_assets/web-app/map-table-columns/MapFields2.png
      :alt: The API tab of the Map Fields button with the property name mapFields and its query
      :width: 100%

#. Click **Save**.

Step 5: Add the names to choose from
------------------------------------

#. Drag **Select Boxes** onto the page.

#. On the **Display** tab, type ``Columns`` in **Label**. Use exactly this word.
   Tick **Hidden**, because people do not need to see this field.

   .. figure:: ../../../_assets/web-app/map-table-columns/SelectBox1.png
      :alt: The check boxes at the end of the Display tab with Hidden ticked
      :width: 50%

#. On the **Data** tab, add one row under **Values** for each name:

   * **Label** is the name that people see.
   * **Value** is the column name that your notebook or workflow uses.

#. Under **Default Value**, tick the names that people must match.

   .. figure:: ../../../_assets/web-app/map-table-columns/SelectBox2.png
      :alt: The Data tab of the Select Boxes with the names House price and Bedrooms, and House price ticked
      :width: 100%

#. Further down on the same tab, clear **Omit Value From Submission Data When
   Conditionally Hidden**. This keeps the values while the field is hidden.

#. Click **Save**.

Step 6: Add the Next button
---------------------------

#. Drag a **Button** onto the page and type ``Next`` in **Label**.

#. Set **Action** to **Event** and type ``next`` in **Button Event**.

#. Further down on the same tab, tick **Disabled**.

   .. figure:: ../../../_assets/web-app/map-table-columns/ButtonDisable.png
      :alt: The check boxes at the end of the Display tab with Disabled ticked
      :width: 50%

#. On the **API** tab, check that **Property Name** is ``next``.

#. Click **Save**, then **Done** at the top right.

Step 7: Run the app
-------------------

#. Choose a database and a table.

   .. figure:: ../../../_assets/web-app/map-table-columns/RunApp1.png
      :alt: The app page with a database and a table chosen and the Map Fields button
      :width: 80%

#. Click **Map Fields**. The first rows of the table open. Choose the matching name
   above each column. Skip the columns you do not need.

   .. figure:: ../../../_assets/web-app/map-table-columns/RunApp2.png
      :alt: The table with a list above each column to choose the matching name
      :width: 80%

#. Click **OK**. The **Next** button now works.

The app sends the choices as one text, in the order of the table columns, with
commas between them. Skipped columns are empty. The parameter has the property
name of the **Select Boxes**, here ``columns``.
