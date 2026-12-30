Running Analytical App
======================

When you run an app, you go through its stages one by one. This page uses an app
with three stages: upload a file, choose filters, and see the results.

Step 1: Open the app
--------------------

#. Open the project and click **Applications** in the left menu.

#. On the app's card, click **Run**, the green play icon.

   .. figure:: ../../_assets/web-app/run-app/play-run-option.png
      :alt: The card of Sales-Analysis-App. The green play icon is the second icon at the bottom left
      :width: 60%

Step 2: Upload your file
------------------------

#. Drop your file on the **Upload** field, or click **browse** and choose it.

#. In **Destination Path**, type the folder on the server where the file should
   go, for example ``/data/sales``.

   .. figure:: ../../_assets/web-app/run-app/upload-file.png
      :alt: The Upload Data stage with the file sales.csv and the destination path /data/sales
      :width: 100%

#. Click **Upload** and wait for the message that the file was uploaded.

#. Click **Next**.

Step 3: Choose the values
-------------------------

#. Choose the values you want, for example two regions and a sales channel.

   .. figure:: ../../_assets/web-app/run-app/parameter-stage.png
      :alt: The Choose Filters stage with the regions Asia and Europe ticked and the sales channel Online
      :width: 100%

#. Click **Next**. Your values are kept when you go to another stage. To change
   them, click **Back**.

Step 4: Run and see the results
-------------------------------

#. Click **Run**. The results show up below the buttons.

   .. figure:: ../../_assets/web-app/run-app/execute.png
      :alt: The Results stage with the title Profit by product and the buttons Back and Run
      :width: 100%

#. To try other values, click **Back**, change them, and run again.

See earlier runs
----------------

#. On the app's card, click **View App**, the eye icon. You see a list of the
   app's runs.

#. Click the name of a run to see its results.

   .. figure:: ../../_assets/web-app/run-app/execute-name.png
      :alt: The details page of Sales-Analysis-App with its earlier run on the left and its three stages on the right
      :width: 100%

If you use Databricks
---------------------

With a Databricks connection, some things are different when you upload a file:

* The file goes to DBFS. If the folder does not exist, it is created. If you leave
  **Destination Path** empty, the file goes to the **FileStore** folder.
* The file can be up to 1 GB.
* After the upload, a window shows the first 30 rows of the file.

  .. figure:: ../../_assets/web-app/run-app/file-info.png
     :alt: The window with the first rows of the uploaded file
     :width: 80%

* If the app asks you to match columns, choose the matching column from each list.

  .. figure:: ../../_assets/web-app/run-app/select-field.png
     :alt: The window with a list above each column to match it
     :width: 80%

  If you miss a column that is needed, you see an error. Choose the missing column
  and try again.

  .. figure:: ../../_assets/web-app/run-app/error-notification.png
     :alt: The error for a needed column that was not matched
     :width: 80%

* To check that the file is there, open **Data** in the top menu, click **DBFS**
  and search for the file name.

  .. figure:: ../../_assets/web-app/run-app/search-file.png
     :alt: The Databricks file system page with churn typed in the search box and the file churn.csv in the list
     :width: 100%
