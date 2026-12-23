Step 3 : Create Dataset
=======================

A dataset is a data file with its settings saved in one place: where the file is, how to read it, and the names and types of its columns. Once you create a dataset, you can use it in any workflow of the project.

Open the Datasets page
----------------------

#. Open your project.
#. Click **Datasets** in the left sidebar.
#. Click **Create**. If the project has no datasets yet, click **Create dataset**.

Choose where the data comes from
--------------------------------

The **Create Dataset** window opens. Pick one of these:

* **From Existing File**: use a file that is already on the file system, such as the one you uploaded in step 2.
* **By Uploading New File**: upload a file from your computer.
* **Using Connection**: read a table from a database, such as Snowflake, MySQL, PostgreSQL or Oracle.

In this example, we pick **From Existing File**.

.. figure:: ../../_assets/tutorials/dataset/Create-Dataset/NewDataset-1.png
   :alt: The Create Dataset window with From Existing File, By Uploading New File and Using Connection
   :width: 65%

Then pick the format of the file. Here, we pick **CSV**.

.. figure:: ../../_assets/tutorials/dataset/Create-Dataset/NewDataset-2.png
   :alt: The From Existing File window with the AVRO, CSV, JSON, PARQUET, DELTA and XML formats
   :width: 65%

Fill in the details
-------------------

The **Dataset Details** page opens. Fill in these fields:

* **Name**: a name for the dataset, such as *Housing*.
* **Category**: a word to group your datasets by, such as *Real estate*.
* **Description**: a few words about the data.
* **Mode**: what to do with rows that cannot be read. **PERMISSIVE** keeps them and leaves the bad values empty, **DROPMALFORMED** skips them, and **FAILFAST** stops with an error.
* **Read Options**: extra settings for reading the file. Click **Add read option** to pick one from the list. Most of the time you can leave this empty.
* **Path**: where the file is. Type the path, or click the **Browse** button next to it to pick the file. You can also give a folder. Then every file in it is read, so all of them must have the same columns.
* **Delimiter**: the character between the values, such as a comma or a tab.
* **Has Header Row**: **True** if the first row of the file has the column names.
* **Drop Special Character In Column Name**: **True** removes special characters from the column names.

Check the data
--------------

Click **UPDATE SAMPLE DATA / SCHEMA**. Sparkflows reads the first rows of the file and shows them under **Sample Data**, with the type it found for each column.

Below that, **Schema** lists every column with its name, type and format. You can change them there. For example, you can rename a column or set the format of a date column.

.. figure:: ../../_assets/tutorials/dataset/Create-Dataset/NewDataset-3.png
   :alt: The Dataset Details page for a CSV file, with the sample data loaded
   :width: 100%

Save the dataset
----------------

Click **Save**. The dataset now shows up on the **Datasets** page, and you can use it in your workflows.

.. figure:: ../../_assets/tutorials/dataset/Create-Dataset/NewDataset-5.png
   :alt: The Datasets page with the new Housing dataset
   :width: 100%
