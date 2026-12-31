Anomaly Detection
===============

Sparkflows provides the below processors for performing Anomaly Detection using H2O.
     
H2O Isolation Forest
----------

Isolation Forest is similar in principle to Random Forest and is built on the basis of decision trees. Isolation Forest, however, identifies anomalies or outliers rather than profiling normal data points. Isolation Forest isolates observations by randomly selecting a feature and then randomly selecting a split value between the maximum and minimum values of that selected feature.

For more details, visit the H2O website at: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/if.html

Below are the required parameters which can be specified in the H2O Isolation Forest processor:

.. list-table:: H2O Isolation Forest
   :widths: 20 80
   :header-rows: 1

   * - Parameters
     - Description
   * - Sample Size
     - The number of rows picked at random to train each tree.
   * - Sample Rate
     - The share of rows used for each tree, from 0.0 to 1.0. When it is set, **Sample Size** is not used.
   * - Feature Columns
     - The columns used to work out the anomaly score.
   * - Validation Label Column
     - A column that marks the known anomalies, for example with 0 and 1. It is optional.
   * - Ignore Columns
     - The columns to leave out of the model.
   * - Columns to Categorical
     - Number or text columns that should be treated as categories.
   * - mtries
     - The number of columns to try at each split. Use -1 for the default.
   * - Contamination
     - The share of rows you expect to be anomalies. For example, 0.01 means 1%.
   * - Number of Trees
     - The number of trees to build.
     
.. figure:: ../../../_assets/model/h2o/isolation-forest.png
   :alt: H2O Isolation Forest
   :width: 90%
   
For more details on other parameters, visit: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/if.html#defining-an-isolation-forest-model

