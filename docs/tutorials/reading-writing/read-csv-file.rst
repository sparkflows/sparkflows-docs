Read CSV Files
=================

Sparkflows enables you to read CSV files.

Workflow
--------

The below workflow does the following:

* Reads data from a CSV file.
* Prints a few records of the DataFrame.

.. figure:: ../../_assets/user-guide/read-write/csv-wf.png
   :alt: Read CSV workflow
   :width: 60%

Reading from CSV File
---------------------

It reads data from a CSV File using Read CSV processor.

* **Path** : Path of CSV file.
* **Separator** : CSV separator.
* **Header** : Whether the CSV file has a header line.
* **Drop Special Character In ColumnName** : Whether to drop the special characters and spaces in column name.
* **Mode** : Mode for dealing with corrupt records during parsing.
* **Enforce Schema** : If it is set to true, the specified or inferred schema will be forcibly applied to datasource files, and headers in CSV files will be ignored. If the option is set to false, the schema will be validated against all headers in CSV files in the case when the header option is set to true.
* **Whether to Add Input File Name as Column in the Dataframe** : Adds a new column named input_file_name.
* **Encoding** : Decodes the CSV files by the given encoding type.
* **Quote** : Sets a single character used for escaping quoted values where the separator can be part of the value.
* **Escape** : Sets a single character used for escaping quotes inside an already quoted value.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

On the **General** tab, enter the path of the CSV file or pick it with **Browse File System**.

.. figure:: ../../_assets/user-guide/read-write/CSV-Config-General.png
   :alt: Read CSV General tab
   :width: 60%

On the **InferSchema** tab, click **InferSchema**. Sparkflows reads the file and fills in the column names and types.

.. figure:: ../../_assets/user-guide/read-write/CSV-Config.png
   :alt: Read CSV InferSchema tab
   :width: 60%
   
Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/user-guide/read-write/CSV-Output.png
   :alt: Read CSV output
   :width: 60%

Prints the Results
------------------

It prints the first few records of the DataFrame using the Print N Rows processor.
