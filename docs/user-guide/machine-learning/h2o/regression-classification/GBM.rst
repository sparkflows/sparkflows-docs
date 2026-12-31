H2O GBM
-------

Gradient Boosting Machine (for Regression and Classification) is a forward learning ensemble method. The guiding heuristic is that good predictive results can be obtained through increasingly refined approximations. H2O’s GBM sequentially builds regression trees on all the features of the dataset in a fully distributed way - each tree is built in parallel.

For more details, visit the H2O website at: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/gbm.html

Below are the required parameters which can be specified in the H2O GBM processor:

.. list-table:: H2O GBM
   :widths: 20 80
   :header-rows: 1

   * - Parameters
     - Description
   * - Is Response Column Categorical
     - Choose **true** when the label column holds classes (classification) and **false** when it holds numbers (regression).
   * - With Contributions
     - Choose **true** to get the Shapley values, which show how much each column adds to a prediction.
   * - Label Column
     - The column that the model learns to predict.
   * - Feature Columns
     - The columns that the model learns from.
   * - Columns to Categorical
     - Number or text columns that should be treated as categories.
   * - Split Ratio
     - The part of the data used for training. For example, 0.8 uses 80% of the rows.
   * - Balance Classes
     - Choose **true** to add more rows of the small classes, so that all classes have a similar size.
   * - Number of Folds
     - The number of folds for cross-validation. Use 0 to turn it off.
   * - Number of Trees
     - The number of trees to build.
   * - Ignore Const Columns
     - Choose **true** to leave out columns that have only one value.


.. figure:: ../../../../_assets/model/h2o/3.PNG
   :alt: H2O GBM
   :width: 80%

For more details on other parameters, visit: http://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/gbm.html#defining-a-gbm-model
