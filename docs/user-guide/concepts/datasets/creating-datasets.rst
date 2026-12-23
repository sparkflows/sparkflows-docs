Creating Dataset
================

To create a dataset, open your project, click **Datasets** in the left sidebar, and then click **Create**. The **Create Dataset** window gives you three ways:

* **From Existing File**: use a file that is already on the file system.
* **By Uploading New File**: upload a CSV, Parquet, Avro, JSON or Excel file from your computer.
* **Using Connection**: read a table from a database, such as Snowflake, MySQL, PostgreSQL or Oracle.

.. figure:: ../../../_assets/tutorials/dataset/Create-Dataset/NewDataset-1.png
   :alt: The Create Dataset window with its three options
   :width: 65%

For a file, you then pick its format and fill in the **Dataset Details** page. For a step-by-step example, see :doc:`/user-guide/quick-start/3-create-datasets`.

The fields
----------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Field
     - What it is for
   * - Name
     - The name of the dataset.
   * - Category
     - A word to group your datasets by.
   * - Description
     - A few words about the data.
   * - Path
     - Where the data is. It can be one file, or a folder of files that all have the same columns.
   * - Delimiter
     - The character between the values of a CSV file, such as a comma or a tab.
   * - Has Header Row
     - Whether the first row of the file has the column names.
   * - Drop Special Character In Column Name
     - Whether to remove special characters from the column names.
   * - Mode
     - What to do with rows that cannot be read. **PERMISSIVE** keeps them and leaves the bad values empty, **DROPMALFORMED** skips them, and **FAILFAST** stops with an error.
   * - Read Options
     - Extra settings for reading the file, picked from a list.

Check the schema
----------------

Click **UPDATE SAMPLE DATA / SCHEMA** to read the first rows of the data. Sparkflows shows them under **Sample Data**, and lists the columns and their types under **Schema**. You can rename a column, change its type or set its format before you save.

.. figure:: ../../../_assets/tutorials/dataset/Create-Dataset/NewDataset-3.png
   :alt: The Dataset Details page with the sample data loaded
   :width: 100%

Click **Save** to save the dataset. It then shows up on the **Datasets** page.
