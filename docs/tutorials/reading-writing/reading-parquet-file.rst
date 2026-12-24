Read Parquet Files
==================

Sparkflows enables users to read Parquet files.

Workflow
--------

Below is the workflow. It does the following:

* Reads data from a Parquet file.
* Prints the sample result.

.. figure:: ../../_assets/tutorials/read-write/writing-parquet/parquet-wf.png
   :alt: Read Parquet workflow
   :width: 60%

Reading from Parquet File
-------------------------

It reads data from a Parquet file using the Read Parquet processor.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

On the **General** tab, enter the path of the Parquet file or pick it with **Browse File System**.

.. figure:: ../../_assets/tutorials/read-write/writing-parquet/parquet-config-general.png
   :alt: Read Parquet General tab
   :width: 60%

On the **InferSchema** tab, click **InferSchema**. Sparkflows reads the file and fills in the column names and types.

.. figure:: ../../_assets/tutorials/read-write/writing-parquet/parquet-config.png
   :alt: Read Parquet InferSchema tab
   :width: 60%
   
Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/read-write/writing-parquet/parquet-output.png
   :alt: Read Parquet output
   :width: 60%

Prints the Results
------------------

It prints the first few records using the Print N Rows processor.
