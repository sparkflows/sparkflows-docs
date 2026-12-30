Export and Import Analytical Apps
=================================

You can save an app as a file and load it into another project or another
Sparkflows server. Use this to copy an app or to move it, for example from a test
server to the live one.

Export an app
-------------

#. Open the project and click **Applications** in the left menu.

#. On the app's card, click the three dots, then **Export**.

   .. figure:: ../../_assets/web-app/export-import/export-button.png
      :alt: The three dots menu of Sales-Analysis-App with Edit, Export, Update by Import and Delete
      :width: 75%

Your browser downloads the app as a JSON file.

Import an app
-------------

#. Open the project where you want the app and click **Applications** in the left
   menu.

#. Click **Import** at the top right, then **From Application JSON**.

   .. figure:: ../../_assets/web-app/export-import/import-button.png
      :alt: The Import button with the menu item From Application JSON
      :width: 60%

#. Drop the JSON file on the window, or click **browse** and choose it.

   .. figure:: ../../_assets/web-app/export-import/upload-json-file.png
      :alt: The Upload JSON File window with a place for the file and three import options
      :width: 80%

   The window then shows the name of the file.

   .. figure:: ../../_assets/web-app/export-import/browse-file.png
      :alt: The Upload JSON File window with the file Sales-Analysis-App.json and the Import button
      :width: 80%

#. Every app has a key. Choose what happens with it:

   .. list-table::
      :header-rows: 1
      :widths: 45 55

      * - Option
        - What happens
      * - **Overwrite application if same key exists in the project**
        - If the project already has an app with this key, the file replaces it.
      * - **Create a new key if one already exists**
        - If the key is already used, you get a second app with a new key. The old
          app stays.
      * - **Create a new key**
        - The app is added as a new app.

#. Click **Import**. The app shows up on the Applications page.

   .. figure:: ../../_assets/web-app/export-import/app-import.png
      :alt: The card of Sales-Analysis-App on the Applications page
      :width: 60%

Update an app from a file
-------------------------

To replace one app with the version from a file, click the three dots on its card,
then **Update by Import**. Choose the JSON file and click **Import**.

Import into Databricks
----------------------

With a Databricks connection, you can also choose **Import Into Databricks** under
**Import**. The window then has three more options for the Databricks job:

* **Existing Job ID in Analytical Apps:** the app keeps the job ID from the JSON
  file.

  .. figure:: ../../_assets/web-app/export-import/job-id1.png
     :alt: The import window with Existing Job ID in Analytical Apps chosen
     :width: 65%

* **Use existing Job with matching Notebook path if exists Or else create New Job:**
  the app uses the job that runs this notebook. If there is none, a new job is
  created.

  .. figure:: ../../_assets/web-app/export-import/job-id2.png
     :alt: The import window with the option to use an existing job or create a new one
     :width: 65%

* **Create New Job with Notebook path:** a new job is always created.

  .. figure:: ../../_assets/web-app/export-import/job-id3.png
     :alt: The import window with Create New Job with Notebook path chosen
     :width: 65%

For the last two options, you can type the path in **Notebook Path**. If you leave
it empty, the path from the JSON file is used.
