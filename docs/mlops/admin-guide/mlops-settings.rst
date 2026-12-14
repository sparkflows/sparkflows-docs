MLOps Settings by Service
=========================

All MLOps settings are on one tab: **Administration > Configurations and Connections > All Configurations > MLOps**. The tab holds the settings for MLflow, Kubeflow, Amazon SageMaker and model monitoring together. This page lists which settings belong to which service, so you only fill in the ones you use. Leave the rest empty.

After changing a value, click **Save Configurations**. The new values take effect without a restart.


1. Turn features on
-------------------

.. list-table::
   :widths: 35 65
   :header-rows: 1

   * - Setting
     - What it does
   * - ``mlops.mlflow``
     - ``true`` shows the **Register** action on the ML Models page (register models in MLflow).
   * - ``mlops.model.serve``
     - ``true`` makes **Deploy Model** clickable in the ⋮ menu of a model on the ML Models page.
   * - ``mlops.target.deployment``
     - Where **Deploy Model** sends models: ``mlflow`` (the default; served with MLflow), ``kubeflow`` or ``sagemaker``. **Deploy Model**, **View Event History**, **Undeploy Model** and **Promote** appear in the ⋮ menu only when this has a value.

       The dropdown lists only ``kubeflow`` and ``sagemaker``. When the value is the default ``mlflow``, the box looks empty. Leave it untouched to serve with MLflow. Choosing the empty entry removes **Deploy Model** from the menu, and ``mlflow`` cannot be picked there again.
   * - ``mlops.models.state.values``
     - The stages a model can move through, for example ``Dev,QA,Production``.


2. MLflow
---------

Needed for registering models and for serving them with MLflow. See :doc:`/mlops/admin-guide/mlflow` for the full steps.

.. list-table::
   :widths: 35 65
   :header-rows: 1

   * - Setting
     - Needed when
   * - ``mlops.mlflow.trackingURL``
     - Always. The MLflow URL.
   * - ``mlops.mlflow.auth.type``
     - Always. **Basic**, **OAuth SSO** or **OAuth Config**.
   * - ``mlops.mlflow.username``, ``mlops.mlflow.password``
     - **Basic**, when MLflow uses a username and password.
   * - ``mlops.mlflow.token``
     - **Basic**, when MLflow uses a fixed access token.
   * - ``mlops.mlflow.oauth.config``
     - **OAuth Config**: the OAuth configuration to get the token from.
   * - ``mlops.mlflow.token.path``
     - Only when the token comes from a file on the Python engine machine (for example on HPE Ezmeral).
   * - ``mlops.mlflow.deploy.mode``
     - When serving with MLflow (``mlops.target.deployment`` = ``mlflow``): ``local``, ``remote`` or ``fire_mlops_server``.
   * - ``mlops.mlflow.dns.or.ip``, ``mlops.mlflow.pem.file.path``
     - Only for ``remote`` deploy mode: SSH address and key of the MLflow machine.
   * - ``mlops.fireMLOpsHostPort``
     - Only for a Fire MLOps server on another machine: its URL.
   * - ``mlops.port``
     - When serving with MLflow: models are served on the ports above this one.
   * - ``mlops.timeout``
     - Optional. Timeout in seconds passed to ``mlflow models serve`` when a model is served with MLflow.


3. Kubeflow
-----------

Only when ``mlops.target.deployment`` is ``kubeflow``. See *As Registered Models in Kubeflow* in :doc:`/mlops/admin-guide/online-model-serving`.

``mlops.kubeflow.hostport``, ``mlops.kubeflow.username``, ``mlops.kubeflow.password``, ``mlops.kubeflow.config.path``, ``mlops.kubeflow.namespace``, ``mlops.kubeflow.service.account``, ``mlops.kubeflow.affinity``, ``mlops.kubeflow.toleration``, ``mlops.kubeflow.ua``, ``mlops.kubernetes.config.path``, ``mlops.kubernetes.images.namespace``, ``mlops.docker.registry.sparkflows``, ``mlops.docker.context.path``, ``mlops.fire.server.jar.name``, ``mlops.deployment.container.port``, ``mlops.service.port``, ``mlops.service.target.port``.


4. Amazon SageMaker
-------------------

Only when ``mlops.target.deployment`` is ``sagemaker``. See *As Registered Models in Sagemaker* in :doc:`/mlops/admin-guide/online-model-serving`.

``mlops.region``, ``mlops.aws_id``, ``mlops.arn``.


5. S3 storage for model artifacts
---------------------------------

Only when model artifacts are stored in S3 or an S3-compatible store (for example MinIO).

``mlops.aws.s3.access.key``, ``mlops.aws.s3.secret.key``, ``mlops.aws.s3.endpoint.url``, ``mlops.aws.s3.ignore.tls``.


6. Model status and scoring data
--------------------------------

.. list-table::
   :widths: 35 65
   :header-rows: 1

   * - Setting
     - What it does
   * - ``mlops.status.update.job.enable``
     - ``true`` runs a job that refreshes the deployment status of models.
   * - ``mlops.status.update.cron.expression``
     - When that job runs (Quartz cron expression).
   * - ``mlops.model.score.data.days.keepInDB``
     - Days of model scoring data to keep in the database (default 30).
   * - ``mlops.model.score.data.count.keepInDB``
     - Number of model scoring records to keep in the database (default 100).
   * - ``mlops.external.model.base.path``
     - Base path for models built outside Sparkflows.
