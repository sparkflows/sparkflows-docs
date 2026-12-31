H2O DRF
-------

Distributed Random Forest (DRF) is a powerful classification and regression tool. When given a set of data, DRF generates a forest of classification or regression trees, rather than a single classification or regression tree. Each of these trees is a weak learner built on a subset of rows and columns. More trees will reduce the variance. Both classification and regression take the average prediction over all of their trees to make a final prediction, whether predicting for a class or numeric value. (Note: For a categorical response column, DRF maps factors (e.g. ‘dog’, ‘cat’, ‘mouse) in lexicographic order to a name lookup array with integer indices (e.g. ‘cat -> 0, ‘dog’ -> 1, ‘mouse’ -> 2.).

For more details, visit the H2O website at: http://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/drf.html

Below are the required parameters which can be specified in the H2O DRF processor:

.. list-table:: H2O DRF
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
     
.. figure:: ../../../../_assets/model/h2o/1.PNG
   :alt: H2O DRF
   :width: 80%

For more details on other parameters, visit: http://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/drf.html#defining-a-drf-model  
