Rename Columns
==============

This workflow reads a dataset, gives some of its columns new names and prints the result.

Workflow
--------

The below workflow:

* Reads data from a dataset.
* Renames the selected columns.
* Prints the result.

.. figure:: ../../_assets/tutorials/data-cleaning/rename-columns/5.PNG
   :alt: Rename Columns
   :width: 80%

Reading from Dataset
---------------------

It reads the Titanic dataset.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/rename-columns/6.PNG
   :alt: Rename Columns
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/rename-columns/7.PNG
   :alt: Rename Columns
   :width: 80%

Rename Columns
--------------

Select a column and type its new name. Here, four columns get a new name:

* ``PassengerId`` becomes ``Passenger_Id``
* ``Survived`` becomes ``Has_Survived``
* ``Pclass`` becomes ``Ticket_Class``
* ``Name`` becomes ``Passenger_Name``

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/rename-columns/8.PNG
   :alt: Rename Columns
   :width: 80%

Processor Output
^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-cleaning/rename-columns/9.PNG
   :alt: Rename Columns
   :width: 80%

Prints the Result
------------------

It prints the first few rows with the new column names.
