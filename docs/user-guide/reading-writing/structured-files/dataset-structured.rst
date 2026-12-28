Dataset Structured
==================
This node creates a DataFrame based on rows from a dataset. It appears as **Read Dataset** in the workflow editor.

Below is a sample workflow which contains the Read Dataset processor in Sparkflows. It demonstrates the usage of Read Dataset node to create a DataFrame based on rows from a dataset.

It does the following processing of data:

*	Creates a DataFrame based on rows from a dataset using the Read Dataset node.
*	Prints the created dataset.

.. figure:: ../../../_assets/user-guide/read-write/read-structured/DatasetStructured-WF.png
   :alt: readwrite_userguide
   :width: 50%
   
**Read Dataset node configuration**

The Read Dataset node is configured as below.

*	Dataset to be used to create DataFrame is to be selected in the ``Dataset`` list.
*	Output prints the DataFrame so created based on the data from the selected dataset.

.. figure:: ../../../_assets/user-guide/read-write/read-structured/DatasetStructuredConfig.png
   :alt: readwrite_userguide
   :width: 70%
   
**Read Dataset node output**

Output of the Read Dataset node prints the DataFrame so created based on data from the selected dataset.

.. figure:: ../../../_assets/user-guide/read-write/read-structured/DatasetStructuredOutput.png
   :alt: readwrite_userguide
   :width: 70%       	    
