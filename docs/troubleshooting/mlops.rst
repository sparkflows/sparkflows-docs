MLOps 
=================
This document explains some of the common issues and corresponding resolutions related to MLOps.

1. Deployment Error: 'TypeError' with 6 Arguments Given
-------------------

**Problem**
+++++++++

Getting Exception : 'TypeError: _send_request() takes 5 positional arguments but 6 were given` when trying to deploy the model.

**Solution**
++++++++

Upgrade boto3 on Sparkflows machine and the MLflow machine: ::

 pip install --upgrade boto3


2. MLflow: "Authentication required" or "You are not authenticated"
-------------------

**Problem**
+++++++++

Registering a model, or logging to MLflow from a script, fails with ``RestException: INTERNAL_ERROR ... {'detail': 'Authentication required'}`` or ``401 You are not authenticated``.

**Solution**
++++++++

MLflow rejected the credentials. Make sure ``mlops.mlflow.auth.type`` matches how your MLflow server is protected, and that scripts set ``MLFLOW_TRACKING_USERNAME`` / ``MLFLOW_TRACKING_PASSWORD`` or ``MLFLOW_TRACKING_TOKEN``. See :doc:`/mlops/admin-guide/mlflow` for the full steps.
