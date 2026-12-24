Save as CSV Files
=================

Sparkflows enables the user to write CSV files.

Workflow
--------

The below workflow does the following:

* Reads data from a CSV file.
* Save CSV to a specified location.

.. figure:: ../../_assets/user-guide/read-write/save-csv/save-csv-wf.png
   :alt: Save CSV workflow
   :width: 60%

Reading from CSV File
---------------------

It reads data from a CSV File using Read CSV Processor.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/user-guide/read-write/save-csv/read-csv-config.png
   :alt: Read CSV InferSchema tab
   :width: 60%
   
Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/user-guide/read-write/save-csv/read-csv-output.png
   :alt: Read CSV output
   :width: 60%

Save CSV File
----------------

It saves CSV files in a specified location. Fill in these fields:

* **Path** : Folder where the CSV file is saved.
* **Save Mode** : What to do if the path already has data, such as Append or Overwrite.
* **Header** : Set it to true to write the column names as the first line.
* **Encoding** : Encoding used to write the file.
* **Quote** : Character put around values that contain the separator.
* **Escape** : Character used to escape quotes inside a quoted value.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/user-guide/read-write/save-csv/save-csv-config.png
   :alt: Save CSV configuration
   :width: 60%
   
Once the workflow is executed successfully, the CSV file will be saved to specified location.

.. figure:: ../../_assets/user-guide/read-write/save-csv/save-csv-execution.png
   :alt: Save CSV execution
   :width: 60%
