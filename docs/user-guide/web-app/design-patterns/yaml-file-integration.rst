YAML File Integration
=====================

You can decide which apps each group of users sees. You list the groups and their
details in a file, and Sparkflows compares every app with that file. The file is
a **CSV file**: a table with one header row and commas between the values.

Administrators always see all apps.

Step 1: Create the CSV file
---------------------------

#. Write one row for each group, and save the file on the Sparkflows server.

   .. code-block:: text

      customer_name,instance_permissible_purpose,instance_region,instance_type,instance_bundles
      Sales Team,marketing,global,silver,"{""Core"": {""enabled"": 1}}"
      Finance Team,finance,usa,silver,"{""Core"": {""enabled"": 0}}"

Two columns are always needed:

.. list-table::
   :header-rows: 1
   :widths: 38 62

   * - Column
     - What it holds
   * - ``customer_name``
     - The name of the group.
   * - ``instance_permissible_purpose``
     - The use case that this group may see.

You can add any other columns and use them in a condition. A value can also be
JSON, like ``instance_bundles`` above.

Step 2: Tell Sparkflows where the file is
-----------------------------------------

You need to be an administrator for this step.

#. Click **Administration** at the top, then **Configurations** in the left menu.

#. Open the **App** card and type ``CSV`` in the search box.

#. In **CSV configuration file path**, type the full path of your file.

   .. figure:: ../../../_assets/web-app/yaml-file-integration/path-config.png
      :alt: The App settings, filtered to the setting CSV configuration file path
      :width: 100%

#. Click **Save changes**.

Step 3: Set up the app
----------------------

#. Open the app for editing.

#. In **Use Cases**, type the use case from the file, for example ``marketing``.
   An app without a use case is shown to administrators only.

   .. figure:: ../../../_assets/web-app/yaml-file-integration/use-cases.png
      :alt: The edit page of an app with marketing in Use Cases
      :width: 100%

#. If only some of the rows should count, type a **Condition**.

   .. figure:: ../../../_assets/web-app/yaml-file-integration/edit-app.png
      :alt: The edit page of an app with the use case marketing and the condition instance_region == 'global'
      :width: 100%

#. Click **Save**.

If you don't see **Condition**, the setting **Enable Project change when
connection change** is off. Only administrators and the person who created the
app can change a condition.

Write a condition
-----------------

A condition compares the columns of the file with a value. Put text in straight
single quotes. Use dots to reach a value inside JSON.

.. list-table::
   :header-rows: 1
   :widths: 65 35

   * - Condition
     - The app is shown if
   * - ``instance_region == 'global'``
     - The region is global.
   * - ``instance_region != 'global'``
     - The region is not global.
   * - ``instance_bundles.Core.enabled == 1``
     - The Core bundle is on.
   * - ``instance_region == 'global' && instance_bundles.Core.enabled == 1``
     - Both are true.
   * - ``instance_region == 'global' || instance_bundles.Core.enabled == 1``
     - At least one is true.
