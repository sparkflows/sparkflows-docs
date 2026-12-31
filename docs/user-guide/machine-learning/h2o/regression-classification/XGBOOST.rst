H2O XGBoost
-----------

XGBoost is a supervised learning algorithm that implements a process called boosting to yield accurate models. Boosting refers to the ensemble learning technique of building many models sequentially, with each new model attempting to correct for the deficiencies in the previous model. In tree boosting, each new model that is added to the ensemble is a decision tree. XGBoost provides parallel tree boosting (also known as GBDT, GBM) that solves many data science problems in a fast and accurate way. For many problems, XGBoost is one of the best gradient boosting machine (GBM) frameworks today.

For more details, visit the H2O website at: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/xgboost.html

Below are the required parameters which can be specified in the H2O XGBoost processor:

.. list-table:: H2O XGBoost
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
   * - Number of Folds
     - The number of folds for cross-validation. Use 0 to turn it off.
   * - Number of Trees
     - The number of trees to build.
   * - Ignore Const Columns
     - Choose **true** to leave out columns that have only one value.
     
.. figure:: ../../../../_assets/model/h2o/6.PNG
   :alt: H2O XGBOOST
   :width: 75%   
   
For more details on other parameters, visit: https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science/xgboost.html#defining-an-xgboost-model

