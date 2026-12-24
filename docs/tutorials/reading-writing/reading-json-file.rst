Read JSON Files
===============

Sparkflows enables users to Read JSON files.

Workflow
--------

Below is the workflow. It does the following:

* Reads data from a JSON file.
* Prints the sample result.

.. figure:: ../../_assets/tutorials/read-write/read-json/json-wf.png
   :alt: Read JSON workflow
   :width: 60%

Reading from JSON File
----------------------

It reads data from a JSON file using the Read JSON processor.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

On the **General** tab, enter the path of the JSON file or pick it with **Browse File System**.

.. figure:: ../../_assets/tutorials/read-write/read-json/json-config-general.png
   :alt: Read JSON General tab
   :width: 60%

On the **InferSchema** tab, click **InferSchema**. Sparkflows reads the file and fills in the column names and types.

.. figure:: ../../_assets/tutorials/read-write/read-json/json-config.png
   :alt: Read JSON InferSchema tab
   :width: 60%
   
Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/read-write/read-json/json-output.png
   :alt: Read JSON output
   :width: 60%

Prints the Results
------------------

It prints the first few records.
