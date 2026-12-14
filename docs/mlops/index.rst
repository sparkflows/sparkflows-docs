MLOps Guide
======

Where to start:

#. **Admins** connect the services you use: :doc:`/mlops/admin-guide/mlflow` to register models, then the deployment target (Kubeflow or SageMaker) in :doc:`/mlops/admin-guide/online-model-serving`. :doc:`/mlops/admin-guide/mlops-settings` lists which settings each service needs.
#. **Data scientists** train a model in a workflow, then register, deploy and monitor it from **Models > ML Models**, as described in the :doc:`/mlops/user-guide/index`.
#. The :doc:`/mlops/end-to-end-examples/index` walk through complete examples.

.. panels::
    :container: container-lg pb-3
    :column: text-center col-lg-6 col-md-6 col-sm-6 col-xs-12 p-2
    
    :doc:`/mlops/introduction`
    
    Introduction to MLOps.
    
    ---
    
    :doc:`/mlops/admin-guide/index`

    MLOps Admin Guide.

    ---

    :doc:`/mlops/user-guide/index`

    MLOps User Guide.

    ---

    :doc:`/mlops/end-to-end-examples/index`

    MLOps Examples.



.. toctree::
   :hidden:

   introduction.rst
   admin-guide/index.rst
   user-guide/index.rst
   end-to-end-examples/index.rst










