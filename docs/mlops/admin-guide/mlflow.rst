Connect Sparkflows to MLflow
============================

Sparkflows can register the models you train in Sparkflows in an MLflow Model Registry. Once MLflow is connected, each model on the **ML Models** page gets a **Register** action. When you register a model, Sparkflows:

* creates (or reuses) an MLflow experiment named ``<project name>-<workflow name>``,
* adds a run to it with the model's parameters and metrics, and
* registers the model under the name ``<project name>-<workflow name>``. Each training run of the same workflow becomes a new version of that registered model.

This page covers:

#. Running an MLflow tracking server that Sparkflows can reach.
#. Configuring MLflow in Sparkflows, including authentication.
#. Using an MLflow that is protected by Keycloak.
#. Using the same MLflow from your own scripts and notebooks.

For everything about MLflow itself, see the official `MLflow documentation <https://mlflow.org/docs/latest/index.html>`_.


Step 1: Run an MLflow tracking server
-------------------------------------

If your organisation already runs MLflow (for example managed MLflow, or MLflow behind Keycloak), skip to Step 2. You only need its URL and to know how it is protected.

To run your own, see `MLflow tracking server <https://mlflow.org/docs/latest/self-hosting/architecture/tracking-server/>`_. A minimal server with a database and an artifact folder:

::

    pip install mlflow
    mlflow server --host 0.0.0.0 --port 5000 \
        --backend-store-uri sqlite:///mlflow.db \
        --default-artifact-root ./mlartifacts

Open ``http://<mlflow-host>:5000`` in a browser to check that it is up.

.. note::
   * MLflow listens on port 5000 by default. Both the Sparkflows server and the machine that runs the Sparkflows Python engine must be able to reach that port. Registering is done by the Python engine.
   * The Sparkflows Python engine already includes the MLflow client. Nothing needs to be installed on the Sparkflows side.
   * On macOS, port 5000 is used by AirPlay Receiver. Use another port, such as ``--port 5050``.
   * Use a database (PostgreSQL, MySQL or SQLite) as the backend store. The model registry needs one.

**Optional: require a login (MLflow basic auth)**

MLflow has a built-in username/password login. To turn it on:

::

    pip install "mlflow[auth]"
    export MLFLOW_FLASK_SERVER_SECRET_KEY="<any long random string>"
    mlflow server --app-name basic-auth --host 0.0.0.0 --port 5000 \
        --backend-store-uri sqlite:///mlflow.db \
        --default-artifact-root ./mlartifacts

* The first admin user is ``admin`` with password ``password1234``. Change it straight away; see `MLflow authentication <https://mlflow.org/docs/latest/auth/index.html>`_.
* Without ``mlflow[auth]`` the server stops with *"requires the Flask-WTF package"*.
* Without ``MLFLOW_FLASK_SERVER_SECRET_KEY`` it stops with *"A static secret key needs to be set for CSRF protection"*.

Once a login is required, every call without valid credentials is refused with **401 "You are not authenticated"**. An MLflow behind an SSO proxy answers **"Authentication required"** instead. This applies to Sparkflows and to your own scripts alike.

.. figure:: ../../_assets/mlops/mlflow/mlflow-experiment.png
   :alt: An experiment in the MLflow UI
   :width: 80%

   An experiment and its run in the MLflow UI (logged by the example script in *Using the same MLflow from your own code*).


Step 2: Configure MLflow in Sparkflows
--------------------------------------

#. In Sparkflows, go to **Administration > Configurations and Connections > All Configurations**.
#. Open the **MLOps** tab. All MLflow settings start with ``mlops.mlflow``.
#. Set the values below, then click **Save Configurations**. No restart is needed.

.. figure:: ../../_assets/mlops/mlflow/fire-mlflow-settings.png
   :alt: MLflow settings on the MLOps tab
   :width: 80%

   The MLOps tab with the MLflow settings. The ones everyone sets are outlined.

**Settings everyone needs**

.. list-table::
   :widths: 30 70
   :header-rows: 1

   * - Setting
     - What to put in it
   * - ``mlops.mlflow``
     - ``true``. Shows the **Register** action on the ML Models page. It is near the end of the MLOps tab.
   * - ``mlops.mlflow.trackingURL``
     - The MLflow URL, for example ``http://mlflow.example.com:5000``. This is the only address Sparkflows uses to talk to MLflow.
   * - ``mlops.mlflow.auth.type``
     - How MLflow is protected: **Basic**, **OAuth SSO** or **OAuth Config**. See the next table.
   * - ``mlops.mlflow.deploy.mode``
     - ``local``, unless you serve models from a separate MLflow machine. See *Deploy mode* below.

.. figure:: ../../_assets/mlops/mlflow/fire-mlflow-enable.png
   :alt: mlops.mlflow set to true
   :width: 80%

   ``mlops.mlflow`` set to ``true``.

**Authentication: pick the one that matches your MLflow**

``mlops.mlflow.auth.type`` must match how your MLflow server is protected. If it doesn't, Register fails with *Authentication required*.

.. list-table::
   :widths: 18 32 50
   :header-rows: 1

   * - ``mlops.mlflow.auth.type``
     - Use it when
     - Fill in
   * - **Basic**
     - MLflow has no login, uses MLflow basic auth, or gives you a fixed access token.
     - * No login: leave username, password and token empty.
       * MLflow basic auth: ``mlops.mlflow.username`` and ``mlops.mlflow.password``.
       * Fixed token: ``mlops.mlflow.token``. Sparkflows sends it as ``Authorization: Bearer <token>``. Use either the token or the username/password, not both.
   * - **OAuth SSO**
     - MLflow is protected by the same SSO (for example Keycloak) that users log in to Sparkflows with.
     - Nothing else. Sparkflows sends the access token of the user who clicks Register, and renews it with the user's refresh token when it expires. The user must have **logged in to Sparkflows with SSO**. See *Using an MLflow protected by Keycloak* below.
   * - **OAuth Config**
     - Every user should reach MLflow with one shared OAuth login, instead of their own.
     - ``mlops.mlflow.oauth.config``: pick the OAuth configuration (from **Administration > OAuth**) to get the token from. See *Using an MLflow protected by Keycloak* below.

**Settings you can usually leave empty**

.. figure:: ../../_assets/mlops/mlflow/fire-mlflow-token.png
   :alt: MLflow token settings
   :width: 80%

   ``mlops.mlflow.token.path`` and ``mlops.mlflow.token`` on the MLOps tab.

.. list-table::
   :widths: 30 70
   :header-rows: 1

   * - Setting
     - When it is used
   * - ``mlops.mlflow.token.path``
     - Path to a file that holds an MLflow token (for example ``/etc/secrets/ezua/.auth_token`` on HPE Ezmeral). The file is read on the machine that runs the Sparkflows Python engine. It is used only when Sparkflows sends no token of its own, so tokens from **OAuth SSO**, **OAuth Config** and ``mlops.mlflow.token`` take precedence. Otherwise leave it empty.
   * - ``mlops.mlflow.dns.or.ip``
     - Only for ``deploy.mode = remote``: the SSH address (``user@host``) of the MLflow machine, where Sparkflows starts the model-serving process. It is **not** a second MLflow URL. Leave it empty in ``local`` mode.
   * - ``mlops.mlflow.pem.file.path``
     - Only for ``deploy.mode = remote``: the SSH private key used to reach ``mlops.mlflow.dns.or.ip``.
   * - ``mlops.fireMLOpsHostPort``
     - Only when models are served by a Fire MLOps server on another machine: its URL, ``http://<host>:<port>``. When set, deploy requests go there. Register never uses it.
   * - ``mlops.port``
     - Base port for serving registered models as REST endpoints. Each deployed model gets the next port above the highest one in use, starting at ``mlops.port + 1``.

**Deploy mode**

``mlops.mlflow.deploy.mode`` only matters when a registered model is **served** with MLflow as a REST endpoint. Registering works the same in every mode.

To serve a registered model with MLflow:

* ``mlops.target.deployment`` must be ``mlflow``. That is the default; on the MLOps tab its dropdown then looks empty. Leave it untouched.
* ``mlops.model.serve`` must be ``true``.

Then use **Deploy Model** in the ⋮ menu of the model on the ML Models page. See :doc:`/mlops/admin-guide/mlops-settings`.

* ``local``: the model is served on the Sparkflows machine.
* ``remote``: Sparkflows connects to the MLflow machine over SSH (``dns.or.ip`` + ``pem.file.path``) and serves the model there.
* ``fire_mlops_server``: a Fire MLOps server running next to MLflow serves the model. Set ``mlops.fireMLOpsHostPort`` to its URL (``http://<host>:<port>``). Whenever that setting has a value, deploy requests go to that server (except for Kubeflow). See :doc:`/mlops/admin-guide/online-model-serving`.


Step 3: Register a model
------------------------

#. Run a workflow that trains a model, for example a Spark ML or scikit-learn workflow.
#. Go to **Models > ML Models**.
#. On the model's row, click the **Register** icon (the circled *R*).

.. figure:: ../../_assets/mlops/mlflow/fire-ml-models-register.png
   :alt: Register action on the ML Models page
   :width: 80%

   The Register icon on the ML Models page. Rows already registered show other actions instead.

The model then shows in MLflow under **Models**, named ``<project name>-<workflow name>``, and its run shows under **Experiments** in the experiment of the same name.

Each registered model is a run in that experiment. In the run list of the experiment:

* **User** is the Sparkflows user who clicked Register. (Older releases recorded the operating-system account of the Sparkflows Python engine instead, such as ``sparkflows``.)
* **Version** and the ``version`` tag are the version of the model in Sparkflows (the **Version** column on **Models > ML Models**).
* The ``champion`` tag is ``true`` for the model selected as champion on **Models > ML Models**.

.. figure:: ../../_assets/mlops/mlflow/mlflow-runs-user.png
   :alt: Runs registered from Sparkflows, with the Sparkflows user in the User column
   :width: 100%

   Runs registered from Sparkflows. The experiment is named ``<project name>-<workflow name>``, and the User column shows who registered each model.

After registering, the Register icon is replaced by the **Log Model** icon (a clock). It logs the model again to the same MLflow run, without creating a new version. Each new training run of the workflow creates a new model row, and registering it adds a new version.

If the hover text of the Register icon says *"Persist the model to disk to register"*, the model has no saved path (save the model in the training workflow), or ``mlops.mlflow.trackingURL`` is empty.


Using an MLflow protected by Keycloak
-------------------------------------

If MLflow sits behind Keycloak (for example with an OIDC plugin for MLflow), it only accepts requests that carry a Keycloak access token. A username and password will not work, so use **OAuth SSO** or **OAuth Config**. In both cases, MLflow must accept tokens from the Keycloak realm and client that Sparkflows uses. If your MLflow checks the token audience, ask your Keycloak admin to add the MLflow client to the token with an *Audience* mapper.

**Option A: OAuth SSO (each user's own Keycloak login)**

Use this when users log in to Sparkflows with Keycloak.

#. Set up Sparkflows login with Keycloak, as described in :doc:`/installation/security/authentication/oauth`.
#. Set ``mlops.mlflow.auth.type`` to **OAuth SSO** and click **Save Configurations**.
#. Users log out of Sparkflows and log in again with **Login with SSO**. Sparkflows stores their access and refresh token at login.

When a user clicks Register, Sparkflows sends that user's access token to MLflow, and renews it with the refresh token when it has expired. Two things to know:

* Users who log in with a local Sparkflows password have no Keycloak token, so Register fails for them.
* The refresh token stops working when the user's Keycloak session ends (see the lifetimes table below), unless ``offline_access`` is in ``oauth.client.scope``. Register then fails with *"Your SSO session has expired. Please log out and log in again with SSO, then retry."*

**Option B: OAuth Config (one shared Keycloak login)**

Use this when every user should reach MLflow through one shared login, for example a service user.

#. In Keycloak, in the realm that protects MLflow, open **Clients** and create (or pick) a client with **Client authentication** on and **Standard flow** on. From its **Credentials** tab, copy the **Client secret**.
#. In the client's **Valid redirect URIs**, add ``https://<sparkflows-host>/authorization-code/callback``.
#. In Sparkflows, go to **Administration > OAuth** and click **Add OAuth Settings**. Fill in:

   * **Provider name**: any name, for example ``keycloak-mlflow``.
   * **Grant type**: **Authorization code**.
   * **Client ID** and **Client secret**: from step 1.
   * **Auth URL**: ``https://<keycloak-host>/realms/<realm>/protocol/openid-connect/auth``
   * **Access token URL**: ``https://<keycloak-host>/realms/<realm>/protocol/openid-connect/token``
   * **Scope**: ``openid offline_access``
   * **Callback URL**: ``https://<sparkflows-host>/authorization-code/callback``

#. Click **Get access token**. A Keycloak login window opens; log in as the shared user. When the token is shown, click **Save**.
#. On the MLOps tab, set ``mlops.mlflow.auth.type`` to **OAuth Config**, pick this configuration in ``mlops.mlflow.oauth.config``, and click **Save Configurations**.

.. figure:: ../../_assets/mlops/mlflow/fire-oauth-keycloak.png
   :alt: OAuth configuration for Keycloak
   :width: 70%

   An OAuth configuration for Keycloak in Administration > OAuth.

Sparkflows keeps the refresh token from this login and gets a fresh access token with it on every Register. ``offline_access`` matters here. Without it, the refresh token ends with the Keycloak session (30 minutes idle by default), and Register then fails with *"Refresh token expired or invalid"*. With it, Keycloak issues an offline token that lasts until **Offline Session Idle** (30 days by default) passes without use. When the token does expire, open the configuration in **Administration > OAuth**, click **Get access token** again, and click **Update**.

**Keycloak session and token lifetimes**

All of these are set in the Keycloak admin console, per realm. They are Keycloak settings, not Sparkflows settings.

.. list-table::
   :widths: 25 20 15 40
   :header-rows: 1

   * - Keycloak setting
     - Where
     - Default
     - What it controls
   * - Access Token Lifespan
     - Realm settings > Tokens
     - 5 minutes
     - How long one access token is valid. Sparkflows renews it for you; a token you copy into a script stops working after this.
   * - SSO Session Idle
     - Realm settings > Sessions
     - 30 minutes
     - A browser session (Sparkflows or MLflow UI) without activity for this long ends, and the user must log in again. It also ends the refresh token used by **OAuth SSO**.
   * - SSO Session Max
     - Realm settings > Sessions
     - 10 hours
     - The longest a login lasts, even when active.
   * - Offline Session Idle
     - Realm settings > Sessions
     - 30 days
     - How long an ``offline_access`` token (**OAuth Config**) lasts without being used.

If users are sent back to the Keycloak login every few minutes, ask your Keycloak admin to raise these values to suit your security policy. A single client can also override them, under **Clients > <client> > Advanced**.


Using the same MLflow from your own code
----------------------------------------

Scripts and notebooks that call MLflow directly need their own credentials. Set these environment variables before running them:

::

    export MLFLOW_TRACKING_URI=http://mlflow.example.com:5000

    # MLflow basic auth
    export MLFLOW_TRACKING_USERNAME=<user>
    export MLFLOW_TRACKING_PASSWORD=<password>

    # or, for a token (Keycloak / OAuth / fixed token)
    export MLFLOW_TRACKING_TOKEN=<access token>

Example: train a scikit-learn model, log it, and register it as ``diabetes-rf``:

.. code-block:: python

    import mlflow
    from sklearn.datasets import load_diabetes
    from sklearn.ensemble import RandomForestRegressor
    from sklearn.metrics import r2_score

    mlflow.set_experiment("my-manual-experiment")
    X, y = load_diabetes(return_X_y=True)
    with mlflow.start_run(run_name="random-forest"):
        model = RandomForestRegressor(n_estimators=50, max_depth=5).fit(X, y)
        mlflow.log_params({"n_estimators": 50, "max_depth": 5})
        mlflow.log_metric("r2", r2_score(y, model.predict(X)))
        mlflow.sklearn.log_model(model, name="model", registered_model_name="diabetes-rf")

The run shows in the ``my-manual-experiment`` experiment (see the screenshot in Step 1), and the model under **Models**:

.. figure:: ../../_assets/mlops/mlflow/mlflow-registered-models.png
   :alt: The model registered by the example script
   :width: 80%

   The model registered by the example script, on the Models page of MLflow.

.. note::
   ``log_model(..., name=...)`` is the MLflow 3 form. With MLflow 2 use ``artifact_path="model"`` instead of ``name="model"``.

If these variables are missing or wrong, the first call fails with ``RestException`` and **401 "You are not authenticated"** or **"Authentication required"**. That is MLflow refusing the request; it is not a Sparkflows problem. With Keycloak, a pasted access token lasts only for the Access Token Lifespan (5 minutes by default).


MLflow troubleshooting
----------------------

.. list-table::
   :widths: 35 65
   :header-rows: 1

   * - What you see
     - What to do
   * - Register fails with ``RestException: INTERNAL_ERROR ... {'detail': 'Authentication required'}`` or ``401 You are not authenticated``
     - MLflow refused the credentials. Check that ``mlops.mlflow.auth.type`` matches how MLflow is protected (see the table in Step 2). With **Basic**, check the username and password, or the token. For an MLflow behind Keycloak, use **OAuth SSO** or **OAuth Config**; a username and password will not work there.
   * - Register with **OAuth SSO** fails with *"Selected connection is using OAuth authentication which require an SSO login ... or select Livy connection with Basic Authentication"*
     - The user who clicked Register has no SSO token, usually because they logged in with a local Sparkflows password. Log in to Sparkflows with SSO and try again, or switch to **OAuth Config**. The mention of Livy in this message does not apply to MLflow.
   * - *"Your SSO session has expired. Please log out and log in again with SSO, then retry."*
     - The user's Keycloak session has ended (SSO Session Idle or Max). Log out of Sparkflows, log in again with SSO, and retry.
   * - *"Please select the MLflow OAuth configuration (mlops.mlflow.oauth.config) in MLOps configuration"*
     - ``mlops.mlflow.auth.type`` is **OAuth Config** but no configuration is selected. Pick one in ``mlops.mlflow.oauth.config``.
   * - *"Refresh token expired or invalid"* or *"Could not get an access token from OAuth configuration ..."*
     - The shared login of the OAuth configuration has expired. In **Administration > OAuth**, open the configuration, click **Get access token**, log in, and click **Update**. Add ``offline_access`` to the scope so it lasts longer.
   * - Sent back to the Keycloak login every few minutes (Sparkflows or MLflow UI)
     - The Keycloak session settings are short. See *Keycloak session and token lifetimes* above.
   * - A script fails with *Authentication required* but the MLflow UI works in the browser
     - The browser has a login session; the script doesn't. Set ``MLFLOW_TRACKING_USERNAME`` and ``MLFLOW_TRACKING_PASSWORD``, or ``MLFLOW_TRACKING_TOKEN``, as shown above.
   * - The Register icon is missing on the ML Models page
     - Set ``mlops.mlflow`` to ``true`` and click **Save Configurations**, then reload the page. Models that are already registered show other actions instead of Register.
   * - **Deploy Model** is missing from the ⋮ menu, or greyed out
     - It is shown only when ``mlops.target.deployment`` has a value (``mlflow`` by default; the dropdown shows it as empty), and enabled only when ``mlops.model.serve`` is ``true``. If the empty entry was picked in that dropdown, Deploy Model disappears, and ``mlflow`` cannot be picked there again; contact Sparkflows support to restore it.
   * - Deploy fails with SSH errors
     - Only ``remote`` deploy mode uses SSH. Check ``mlops.mlflow.dns.or.ip`` and ``mlops.mlflow.pem.file.path``, or switch to ``local``.
