Split Dataset By Expression
===========================

You can split the rows of a dataset into two or more groups. Sparkflows has three processors for this:

* **Split By Expression:** Splits the rows in two. Rows that match the condition go one way and all other rows go the other way.
* **Split By Multiple Expressions:** Takes up to five conditions. The rows that match each condition go to their own output.
* **Split:** Splits the rows in two by size, for example 80% and 20%. This is useful when you train a machine learning model.

Workflow
--------

.. figure:: ../../_assets/tutorials/data-preparation/Split-Dataset-By-Expression/split-by-exp-wf.png
   :alt: Dataset
   :width: 100%


The sample workflow above uses two ``Split By Expression`` processors to split a dataset into three groups, based on the ``account_length`` column.

The first one sends the rows below 100 one way and all other rows to the second processor:

.. figure:: ../../_assets/tutorials/data-preparation/Split-Dataset-By-Expression/split_config.PNG
   :alt: Dataset
   :width: 80%

The second one splits the remaining rows at 200:

.. figure:: ../../_assets/tutorials/data-preparation/Split-Dataset-By-Expression/split_config_2.png
   :alt: Dataset
   :width: 80%

Output
------

The three groups are shown below.

Rows with ``account_length`` below 100:

.. figure:: ../../_assets/tutorials/data-preparation/Split-Dataset-By-Expression/split_datafarme_1.PNG
   :alt: Dataset
   :width: 80%

Rows with ``account_length`` from 100 to 199:

.. figure:: ../../_assets/tutorials/data-preparation/Split-Dataset-By-Expression/split_dataframe_2.PNG
   :alt: Dataset
   :width: 80%

Rows with ``account_length`` of 200 and above:

.. figure:: ../../_assets/tutorials/data-preparation/Split-Dataset-By-Expression/split_dataframe_3.PNG
   :alt: Dataset
   :width: 80%
