Read Excel Files
=================

Sparkflows enables you to read Excel files (.xlsx and .xls).

Workflow
--------

The below workflow does the following:

* Reads data from an Excel file.
* Prints a few records of the DataFrame.

.. figure:: ../../_assets/user-guide/read-write/excel/read-excel-wf.png
   :alt: Read Excel workflow
   :width: 60%

Reading from Excel File
-----------------------

It reads data from an Excel file using the Read Excel Advanced processor.

* **Path** : Path of the Excel file, or of a folder that has Excel files.
* **Read subdirectory recursively** : Set it to true to also read the Excel files in the subfolders.
* **Read All Sheets** : Set it to true to read every sheet and join them into one DataFrame. All the sheets must have the same columns.
* **Select Sheets** : Names or numbers of the sheets to read, separated by commas. For example, ``Sheet1,Summary`` or ``0,2``. It is not used when **Read All Sheets** is true.
* **Data Source Mode** : **FullSheet** reads the whole sheet. **CellRange** reads only the cells you give, such as ``A1:F1000``.
* **Start Data Import on Line** : Row number where the data starts. Use it to skip titles or blank rows at the top of the sheet.
* **Header Handling Mode** : Where the column names come from.

  * **FIRST_ROW** : The first row that is read.
  * **PREVIOUS_ROW** : The row just before the start line.
  * **CUSTOM_ROW** : A row that you choose.
  * **NO_HEADER** : The file has no column names, so the columns are named _c0, _c1 and so on.

* **Import Only Sheet Names** : Set it to true to get only the list of sheet names, without the data.
* **Drop Special Character In Column Name** : Set it to true to replace spaces and special characters in the column names with underscores.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

On the **General** tab, enter the path of the Excel file or pick it with **Browse**.

.. figure:: ../../_assets/user-guide/read-write/excel/read-excel-general.png
   :alt: Read Excel Advanced General tab
   :width: 60%

On the **InferSchema** tab, click **InferSchema**. Sparkflows reads the file and fills in the column names and types. If a column has the wrong type, pick the right one from the list.

.. figure:: ../../_assets/user-guide/read-write/excel/read-excel-schema.png
   :alt: Read Excel Advanced InferSchema tab
   :width: 60%

This tab also has these fields:

* **Output File Name as Field** : Adds a column with the file name or the full file path.
* **Output Sheet Name as Field** : Adds a column with the sheet name.
* **Enforce Schema** : Set it to true to use the columns and types listed here and ignore the header in the file.

Click **InferSchema** again if you choose another file or sheet, or if the file has changed.

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/user-guide/read-write/excel/read-excel-output.png
   :alt: Read Excel output
   :width: 60%

Prints the Results
------------------

It prints the first few records of the DataFrame using the Print N Rows processor.
