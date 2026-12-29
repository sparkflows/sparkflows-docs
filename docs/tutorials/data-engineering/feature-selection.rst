Feature Selection
====================

Feature selection helps you find the columns (features) that matter most for what you want to predict. This tutorial shows two ways to do it: by importance and by correlation. It uses the WHO Life Expectancy dataset from Kaggle.

.. contents::
   :depth: 2


Workflow Overview
-------------------------

The below workflow:

* Reads the dataset and drops the rows that have empty cells.
* Ranks the features by importance.
* Ranks the features by correlation.

Run the whole workflow with **Execute** to see the ranked lists.


.. figure:: ../../_assets/tutorials/data-engineering/feature-selection/Overview.PNG
   :alt: Feature Selection
   :width: 100%


Feature Selection With Importance
-----------------------------------

The ``Feature Selection With Importance`` processor trains a model with all the features and shows how much each one helps with the prediction. Select the column you want to predict in **TargetCol** and the columns to compare in **Feature Columns**. Set **MLType** to ``Regression`` if you predict a number, or to ``Classification`` if you predict a group.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/feature-selection/Importance_Config.PNG
   :alt: Feature Selection
   :width: 80%


Ranked Features
^^^^^^^^^^^^^^^^^

In this dataset, ``Adult_Mortality``, ``HIV_AIDS`` and ``Schooling`` matter most for life expectancy.

.. figure:: ../../_assets/tutorials/data-engineering/feature-selection/Importance_Output1.PNG
   :alt: Feature Selection
   :width: 80%


Data Passed to the Next Step
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The dataset itself goes to the next step unchanged. To keep only the best features, add a ``Column Filter`` processor.

.. figure:: ../../_assets/tutorials/data-engineering/feature-selection/Importance_Output2.PNG
   :alt: Feature Selection
   :width: 80%


Feature Selection With Correlation
-----------------------------------

The ``Feature Selection With Correlation`` processor shows how closely each feature follows the column you want to predict. The value is between -1 and 1. A value close to 1 means that both go up together, a value close to -1 means that one goes up when the other goes down, and a value close to 0 means there is no clear link.

Processor Configuration
^^^^^^^^^^^^^^^^^^^^^^^^^

.. figure:: ../../_assets/tutorials/data-engineering/feature-selection/Correlation_Config.PNG
   :alt: Feature Selection
   :width: 80%


Ranked Features
^^^^^^^^^^^^^^^^^

Here, life expectancy goes up with ``Schooling`` (0.73) and goes down as ``Adult_Mortality`` goes up (-0.70).

.. figure:: ../../_assets/tutorials/data-engineering/feature-selection/Correlation_Output1.PNG
   :alt: Feature Selection
   :width: 80%


Data Passed to the Next Step
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Again, the dataset goes to the next step unchanged.

.. figure:: ../../_assets/tutorials/data-engineering/feature-selection/Correlation_Output2.PNG
   :alt: Feature Selection
   :width: 80%
