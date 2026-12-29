Dedup Customers
===============

The same customer can appear more than once in your data, often with a small spelling mistake in the name. This tutorial shows how to find such records in two datasets.


Workflow
--------

The below workflow:


* Reads two datasets and joins them on the ``state`` column.
* Compares the first and last names and gives each pair a score.
* Keeps only the pairs with a high score.


.. figure:: ../../_assets/tutorials/data-engineering/dedup-customers/dedup-wf.png
   :alt: DedupCustomers
   :width: 100%

Input Datasets
---------------------

There are two input datasets, **Dedup Master Dataset** and **Dedup Error Dataset**. Some names in the second one have spelling mistakes.

Dedup Master Dataset
^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/dedup-customers/dataset01.png
   :alt: DedupCustomers
   :width: 80%


Dedup Error Dataset
^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/dedup-customers/dataset02.png
   :alt: DedupCustomers
   :width: 80%


Join the Datasets
-----------------

Both datasets have the same column names. So, the ``Columns Rename`` processor first renames ``first_name`` and ``last_name`` in the second dataset to ``error_first_name`` and ``error_last_name``. The ``Join Using Column`` processor then joins the two datasets on the ``state`` column, and the ``Column Filter`` processor keeps only the four name columns:


.. figure:: ../../_assets/tutorials/data-engineering/dedup-customers/join-output.png
   :alt: DedupCustomers
   :width: 80%

Compare the Names
-----------------

The ``Dedup`` processor compares the columns you pair up and gives each pair a score. A score of 1 means the two values are the same. Here, ``first_name`` is compared with ``error_first_name`` and ``last_name`` with ``error_last_name``. Both use the **levenshtein** algorithm and a weight of 0.5, so each name counts for half of the final ``confidenceScore``.

You can choose from these algorithms:

* **fullmatch:** Gives 1 if the two values are exactly the same, and 0 if they are not.
* **levenshtein:** Counts how many letters must be added, removed or changed to turn one value into the other.
* **jarowinkler:** Works well for short text such as names, and handles typing mistakes and nicknames.
* **jaccard (3 gram):** Cuts both values into small pieces of three and checks how many pieces they share.
* **longestCommonSubsequence:** Finds the longest set of letters that appear in the same order in both values.
* **notionalDistance:** Checks how far apart two numbers are, compared to their size.
* **dateDifference:** Counts the days between two dates.

Dedup Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/dedup-customers/dedup-config.png
   :alt: DedupCustomers
   :width: 100%


Dedup Processor Output
^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/dedup-customers/dedup-output.png
   :alt: DedupCustomers
   :width: 80%


Keep the Close Matches
----------------------

The ``Row Filter`` processor keeps only the pairs with a ``confidenceScore`` above 0.85. Pairs such as *Tyreque Esquivel* and *Tyreque Esqivel* are found, even though one name has a spelling mistake.

.. figure:: ../../_assets/tutorials/data-engineering/dedup-customers/dedup-matches.png
   :alt: DedupCustomers
   :width: 80%
