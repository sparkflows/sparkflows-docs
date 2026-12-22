Install Sparkflows with Docker
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Install Sparkflows on **Linux**, **macOS** or **Windows** with one command. The command runs the Sparkflows install script (``docker.sh``), which uses Docker to start Sparkflows together with its MySQL database.

.. code-block:: bash

   curl -fsSL https://get.sparkflows.net/docker.sh | sh

You do not need to download a Sparkflows package or set up a database yourself. Read the prerequisites below first, so the command works the first time.


What the script does
--------------------

When you run the command, the script:

1. Checks that Docker and Docker Compose are installed and that Docker is running.
2. Creates a folder named ``sparkflows-docker`` in the folder where you ran the command, with the configuration it needs (``docker-compose.yml``, ``.env`` and a ``mysql-init`` folder).
3. Starts two containers: **MySQL 8.0** (the Sparkflows database) and **Sparkflows**.
4. Waits until Sparkflows is ready and prints the address to open.

Your data is kept in Docker volumes, so it is still there after you stop and start Sparkflows again.

.. note::

   The first start takes **10 to 15 minutes**. Sparkflows downloads its files and sets up its database and Python environment. Later starts are much faster.


Prerequisites
-------------

You need three things: a computer with enough resources, **Docker**, and a **terminal** that can run the script. What to install depends on your operating system.

.. list-table::
   :widths: 25 75
   :header-rows: 1

   * - Requirement
     - Details
   * - Memory
     - 16 GB of RAM or more is recommended.
   * - Disk space
     - About 20 GB free.
   * - Internet
     - Needed to download the script, the Docker images and Sparkflows.
   * - Ports
     - ``8080`` (HTTP) and ``8443`` (HTTPS) must be free. You can choose other ports with ``--port`` and ``--https-port``.

Choose your operating system:

.. tab-set::

   .. tab-item:: Linux

      **1. Install Docker Engine with the Compose plugin**

      Follow Docker's guide for your distribution (Ubuntu, CentOS, RHEL and others): https://docs.docker.com/engine/install/

      Make sure the **Docker Compose plugin** is installed too. The Docker guide above includes it.

      **2. Start Docker and allow your user to use it**

      .. code-block:: bash

         sudo systemctl enable --now docker
         sudo usermod -aG docker ${USER}

      Log out and log in again, so the group change takes effect.

      **3. Terminal**

      Use any terminal. ``sh`` and ``curl`` are already available on most Linux systems. If ``curl`` is missing, install it with your package manager, for example ``sudo apt install curl``.

   .. tab-item:: macOS

      **1. Install Docker Desktop**

      Download Docker Desktop for Mac from https://docs.docker.com/desktop/setup/install/mac-install/ (choose Apple chip or Intel chip to match your Mac), open the downloaded file and drag Docker into **Applications**.

      Docker Desktop includes Docker Compose.

      **2. Start Docker Desktop**

      Open Docker Desktop from **Applications** and wait until it shows that Docker is running.

      Docker Desktop limits how much memory containers can use. Open **Settings > Resources** and set **Memory** to at least 8 GB (more is better).

      **3. Terminal**

      Open the built-in **Terminal** app (Applications > Utilities > Terminal). It can run the script as it is. ``curl`` is already installed on macOS.

   .. tab-item:: Windows

      The install script is a shell script, so on Windows you run it from a **Linux terminal (WSL 2)**, not from Command Prompt or PowerShell.

      **1. Turn on WSL 2 and install Ubuntu**

      Open **PowerShell as Administrator** and run:

      .. code-block:: powershell

         wsl --install

      Restart the computer when asked. Then open **Ubuntu** from the Start menu and create a user name and password when it asks.

      **2. Install Docker Desktop**

      Download Docker Desktop for Windows from https://docs.docker.com/desktop/setup/install/windows-install/ and install it with the **WSL 2** option selected.

      Then open Docker Desktop and go to **Settings > Resources > WSL integration**. Turn on the switch next to **Ubuntu**, and select **Apply & restart**. This makes the ``docker`` command work inside Ubuntu.

      Docker Desktop limits how much memory containers can use. If you want to raise it, open **Settings > Resources**.

      **3. Terminal**

      Use the **Ubuntu** window from step 1 for every command on this page.

Check your setup
~~~~~~~~~~~~~~~~

Run these commands in your terminal (the **Ubuntu** window on Windows). Each must print a version number and no error:

.. code-block:: bash

   docker --version
   docker compose version
   curl --version

Then check that Docker is running and that your user may use it:

.. code-block:: bash

   docker info

If ``docker info`` prints an error, start Docker (Docker Desktop on macOS and Windows, ``sudo systemctl start docker`` on Linux). On Linux, if the error mentions *permission denied*, finish step 2 of the Linux prerequisites.


Install Sparkflows
------------------

1. Open your terminal and go to the folder where you want Sparkflows' files to be created. For example:

   .. code-block:: bash

      mkdir -p ~/sparkflows && cd ~/sparkflows

2. Run the install script:

   .. code-block:: bash

      curl -fsSL https://get.sparkflows.net/docker.sh | sh

3. Wait for the script to finish. It shows its progress, and the first start takes 10 to 15 minutes:

   .. code-block:: text

      ==> Writing Docker Compose files to /home/you/sparkflows/sparkflows-docker
      ==> Starting MySQL and Sparkflows ...
      ==> Waiting for Sparkflows on http://localhost:8080/health ...
      ==> Downloading and extracting Sparkflows release...
      ==> Setting up the tables for metadata...
      ==> Starting the sparkflows server...
      ==> Sparkflows is UP and healthy at http://localhost:8080

4. Open your browser and go to:

   .. code-block:: text

      http://localhost:8080

5. Sign in with:

   .. code-block:: text

      admin / admin

.. note::

   Change the ``admin`` password after you sign in, under **Administration > Users**.

.. warning::

   The script gives the database default passwords (``fire`` for the Sparkflows database user and ``rootpass`` for MySQL root). They are fine on your own computer. For any shared or production machine, set your own with ``--db-password`` and ``--mysql-root-password``.


Everyday commands
-----------------

Run these from the same folder where you ran the install script. The script keeps the commands short:

.. list-table::
   :widths: 45 55
   :header-rows: 1

   * - What you want to do
     - Command
   * - Check that Sparkflows is running
     - ``curl -fsSL https://get.sparkflows.net/docker.sh | sh -s -- status``
   * - Follow the Sparkflows logs
     - ``curl -fsSL https://get.sparkflows.net/docker.sh | sh -s -- logs``
   * - Stop Sparkflows (your data is kept)
     - ``curl -fsSL https://get.sparkflows.net/docker.sh | sh -s -- down``
   * - Start it again
     - ``curl -fsSL https://get.sparkflows.net/docker.sh | sh``

You can also use Docker Compose directly from inside the ``sparkflows-docker`` folder:

.. code-block:: bash

   cd sparkflows-docker
   docker compose ps                    # check the containers
   docker compose logs -f sparkflows    # follow the Sparkflows logs
   docker compose down                  # stop Sparkflows, keep the data
   docker compose up -d                 # start it again


Change the defaults
-------------------

Add options after ``sh -s --``. For example, to use port 9090 instead of 8080:

.. code-block:: bash

   curl -fsSL https://get.sparkflows.net/docker.sh | sh -s -- --port 9090

The most useful options:

.. list-table::
   :widths: 32 48 20
   :header-rows: 1

   * - Option
     - What it does
     - Default
   * - ``--port PORT``
     - HTTP port for the Sparkflows web page
     - ``8080``
   * - ``--https-port PORT``
     - HTTPS port
     - ``8443``
   * - ``--dir DIR``
     - Folder where the files are created
     - ``./sparkflows-docker``
   * - ``-r``, ``--release-version V``
     - Sparkflows release to install
     - ``3.3.56``
   * - ``-s``, ``--spark-version V``
     - Spark version
     - ``3.5.2``
   * - ``--db-password PASS``
     - Password of the Sparkflows database user
     - ``fire``
   * - ``--mysql-root-password PASS``
     - Password of the MySQL root user
     - ``rootpass``
   * - ``--pull``
     - Download the latest container images before starting
     - off
   * - ``--no-start``
     - Only create the files; do not start anything
     - off
   * - ``--no-wait``
     - Start Sparkflows and return at once, without waiting until it is ready
     - off
   * - ``--force``
     - Replace an existing ``.env`` file (see below)
     - off

Run ``curl -fsSL https://get.sparkflows.net/docker.sh | sh -s -- help`` to see every option.

.. note::

   If the ``sparkflows-docker`` folder already has a ``.env`` file, the script **keeps it** and does not apply the options you pass. Add ``--force`` to replace it with a new one.


Upgrade Sparkflows
------------------

1. Stop Sparkflows. Your data is kept:

   .. code-block:: bash

      curl -fsSL https://get.sparkflows.net/docker.sh | sh -s -- down

2. Start the new release. Replace ``X.X.XX`` with the release you want. ``--force`` is needed so the new version is written to ``.env``, and ``--pull`` downloads the new image:

   .. code-block:: bash

      curl -fsSL https://get.sparkflows.net/docker.sh | sh -s -- --release-version X.X.XX --force --pull

   If you changed any option when you first installed (for example the ports or passwords), add the same options again, because ``--force`` rewrites ``.env``.

The available releases are listed in the :doc:`release notes </release-notes/binaries>`. Check them for any extra steps a release needs.


Troubleshooting
---------------

.. list-table::
   :widths: 40 60
   :header-rows: 1

   * - Message or problem
     - What to do
   * - ``'docker' is not installed or not on PATH``
     - Install Docker as described in the prerequisites. On Windows, run the command in the Ubuntu (WSL 2) window and turn on WSL integration in Docker Desktop.
   * - ``Docker daemon is not running (or current user lacks permission to access it)``
     - Start Docker Desktop (macOS and Windows) or run ``sudo systemctl start docker`` (Linux). On Linux, also add your user to the ``docker`` group: ``sudo usermod -aG docker ${USER}``, then log out and in.
   * - ``'docker compose' (or 'docker-compose') is required``
     - Install the Docker Compose plugin. Docker Desktop already includes it.
   * - ``port is already allocated``
     - Another program uses port 8080 or 8443. Run the script again with ``--port`` and ``--https-port`` set to free ports.
   * - ``Timed out waiting for ... /health``
     - Sparkflows is probably still starting, as the first start can be slow. Follow its progress with the ``logs`` command above.
   * - ``Container 'sparkflows-agents' is not running``
     - Look at the last log lines with ``docker compose logs -n 100 sparkflows`` from inside the ``sparkflows-docker`` folder. Low memory is a common cause: give Docker more memory and start again.


.. dropdown:: Advanced: run the image manually with ``docker run`` (H2 database)

   Use this older method only if you cannot use the install script above. It runs the ``sparkflows/fire`` image with the built-in H2 database, and keeps Sparkflows' files in a folder on your machine.

   **Install**

   Set up the environment variables. The local mount directory is ``/home/username/sparkflows``. Create this directory with ``mkdir`` and update the path to match your machine. Replace ``XX`` with the Sparkflows version you want to install::

       export SPARK_VERSION=3.5.2
       export RELEASE_VERSION=3.X.XX
       export FIRE_VERSION=3.1.0
       export SPARKFLOWS_ROOT=/home/username/sparkflows

   Pull the Sparkflows image from Docker Hub::

       docker pull sparkflows/fire:py_${SPARK_VERSION}_${RELEASE_VERSION}

   Detailed information can be found in the :doc:`release notes </release-notes/binaries>`.

   Start the image. Increase or reduce the memory (``-m 16g`` gives the container 16 GB) to suit your machine. We recommend 16 GB or more::

       docker run -m 16g -p 8080:8080 -p 8443:8443 \
       -v ${SPARKFLOWS_ROOT}:/usr/local/fire-${RELEASE_VERSION}_spark_${SPARK_VERSION} \
       -e KEYSTORE_PASSWORD=12345678 \
       -e FIRE_HTTP_PORT=8080 \
       -e FIRE_HTTPS_PORT=8443 \
       -e FIRE_VERSION=${FIRE_VERSION} \
       -e DB=h2 \
       sparkflows/fire:py_${SPARK_VERSION}_${RELEASE_VERSION}

   To customise the install, let Sparkflows come up first. Once the UI opens in your browser, follow the :doc:`configuration guide </installation/configuration/index>`. The properties files are in the mounted directory (``/home/username/sparkflows`` above).

   For the ``h2db`` to be reachable from the mounted directory, edit the path in ``conf/db.properties`` to the working directory and restart the container::

       spring.datasource.url = jdbc:h2:file:./firedb  (By default it would be ~/firedb)

   Open ``http://localhost:8080`` and sign in with ``admin/admin``. You can change the user names and passwords as an admin under **Administration > Users**.

   **Override the keystore file**

   Generate the ``keystore.jks`` file and copy it into the local **conf** directory of the mounted folder (``$SPARKFLOWS_ROOT``). Update ``keystore.properties`` with the new password, then restart the container::

       docker restart <container-id>

   **Stop**

   Get the container name, then stop it::

       docker ps
       docker stop <container-id>

   **Upgrade**

   Stop the container, set the environment variables for the new version, and pull the new image as above. Upgrade the MySQL or H2 tables by running the matching script::

       ./create-mysql-db.sh
       ./create-h2-db.sh

   Then start the image with the same ``docker run`` command. The services start and your earlier configuration and workflows appear in the application.
