Read From Delta Lake 
====================

Sparkflows provides seamless integration with Delta Lake, allowing users to efficiently read and process data stored in Delta Lake tables.

Workflow
--------

Below is the workflow. It does the following:

* Reads data from the Delta Lake path.
* Prints the sample result.
* Prints the summary profile of the data.

.. figure:: ../../_assets/user-guide/read-write/read-delta/read-delta-wf.png
   :alt: read-delta-wf
   :width: 60%

Reading from Delta Lake
-----------------------

It reads data from the Delta Lake using the Read Delta processor.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

On the **General** tab, enter the Delta Lake path or pick it with **Browse File System**.

.. figure:: ../../_assets/user-guide/read-write/read-delta/read-delta-general.png
   :alt: Read Delta General tab
   :width: 60%

On the **InferSchema** tab, click **InferSchema**. Sparkflows reads the table and fills in the column names and types.

.. figure:: ../../_assets/user-guide/read-write/read-delta/read-delta-processor.png
   :alt: Read Delta InferSchema tab
   :width: 60%


Prints the Results and the Summary Details 
------------------------------------------

It prints the first 20 records using the Print N Rows processor with the Summary Node providing the summary profiling information.

.. figure:: ../../_assets/user-guide/read-write/read-delta/read-delta-output.png
   :alt: read-delta-output
   :width: 60%

.. figure:: ../../_assets/user-guide/read-write/read-delta/read-delta-sumamry-output.png
   :alt: read-delta-sumamry-output
   :width: 60%
