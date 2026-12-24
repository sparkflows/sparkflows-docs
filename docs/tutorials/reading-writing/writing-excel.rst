Save as Excel Files
===================

Sparkflows enables you to save data as an Excel file (.xlsx).

Workflow
--------

The below workflow does the following:

* Reads data from a CSV file.
* Saves the data as an Excel file in a specified location.

.. figure:: ../../_assets/user-guide/read-write/excel/save-excel-wf.png
   :alt: Save Excel workflow
   :width: 60%

Reading from CSV File
---------------------

It reads data from a CSV file using the Read CSV processor. To set it up, see :doc:`/tutorials/reading-writing/read-csv-file`.

.. figure:: ../../_assets/user-guide/read-write/CSV-Output.png
   :alt: Read CSV output
   :width: 60%

Save Excel File
---------------

It saves the data using the Save Excel Advanced processor. Fill in these fields:

* **Path / File** : Full path of the Excel file, with the file name. For example, ``/data/reports/housing.xlsx``.
* **Save Mode** : What to do if the file already exists.

  * **OverwriteFile** : Replaces the whole file.
  * **OverwriteSheet** : Replaces only the given sheet and keeps the other sheets.
  * **AppendSheet** : Adds the rows below the data already in the sheet.
  * **ErrorIfExists** : Stops with an error.
  * **Ignore** : Does not write anything.

* **Sheet Name** : Name of the sheet to write to.
* **Range** : Cell where the data starts, such as ``C10``, or the block of cells to fill, such as ``B5:G50``. Leave it empty to start at the top of the sheet.
* **Sheet Name / File From Field** : Column whose values are used as sheet names. Each value gets its own sheet.
* **Include Header Row** : Set it to true to write the column names as the first row.
* **Preserve Formatting** : Set it to true to keep the colors, borders and fonts already in the sheet. It works only with **OverwriteSheet** and needs a **Range**.
* **Suppress Output if No Records** : Set it to true to skip creating the file when there is no data.
* **Max Records Per Sheet** : Most rows allowed in one sheet. The rest go to new sheets. Use 0 for no limit.
* **Max Records Per File** : Most rows allowed in one file. The rest go to new files. Use 0 for no limit.
* **Password** : Password to protect the file. Leave it empty if you do not need one.
* **Auto Size Columns** : Set it to true to fit the column widths to the data.

To change how dates and empty values are written, use the **Schema & Formatting** tab.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/user-guide/read-write/excel/save-excel-config.png
   :alt: Save Excel Advanced configuration
   :width: 60%

Once the workflow is executed successfully, the Excel file will be saved to the specified location.

.. figure:: ../../_assets/user-guide/read-write/excel/save-excel-execution.png
   :alt: Save Excel execution
   :width: 60%
