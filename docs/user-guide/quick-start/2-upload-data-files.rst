Step 2 : Upload Data Files
===========================

The workflow needs data to work on. So, the next step will be to upload a data file that you want to process in your workflow.

The steps involved in uploading the data files are:

#. Go to the File System Page.
#. Choose and Upload the Files.
#. View the Uploaded Files.

This document explains in detail the steps required to upload data files in Sparkflows.

Step 1 : Go to the File System Page
-----------------------------------

#. To upload data contained in CSV file format, click **DATA** in the top menu bar to display the drop-down list.
#. From the drop-down list, select the **File System** where you want to upload your data file.

   *Note: The drop-down list will display only the pre-configured file systems e.g. HDFS, DBFS, Snowflake DB, etc.*
#. Open the folder where you want to upload the file, then click **Upload File**.

   .. figure:: ../../_assets/tutorials/quickstart/Upload-Files/Upload-File-1.png
      :alt: File System page with the Upload File button
      :width: 100%

Step 2 : Choose and Upload the Files
------------------------------------

#. Click **browse** and choose one or more CSV files that you want to upload. You can also drop files into the box.
#. Click **Upload All** after choosing the files.

   .. figure:: ../../_assets/tutorials/quickstart/Upload-Files/Upload-File-2.png
      :alt: Upload Files window
      :width: 65%

Step 3 : View the Uploaded Files
--------------------------------

#. On the **File System** page, open the folder to view the uploaded files.

   .. figure:: ../../_assets/tutorials/quickstart/Upload-Files/Upload-File-3.png
      :alt: Uploaded CSV file listed on the File System page
      :width: 100%

To use CSV files in the workflow, Sparkflows also allows you to wrap them in datasets. In the next step, you will create datasets from the files you have just uploaded.
