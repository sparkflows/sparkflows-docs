Install Sparkflows using the TGZ file
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Install Sparkflows directly on a **Linux**, **macOS** or **Windows** machine from the Sparkflows TGZ package, without Docker. Sparkflows runs as a set of processes started from the scripts in the package, and it comes with Apache Spark bundled, so it can run on its own. On Linux and macOS it can also submit jobs to a Spark cluster.

Pick your operating system in the tabs below. The tab you choose stays selected for the whole page.

.. note::

   **Use the TGZ package if** you want Sparkflows on a laptop, desktop or server, with full control over where it is installed and how it is started.

   **Use another method instead if:**

   * You want the fastest setup, or you need the PySpark engine on Windows or macOS: use :doc:`Docker <docker-linux-install>`.
   * You want a guided install on a Windows laptop or desktop: use :doc:`the Windows installer <windows-laptop-desktop-installer>`.
   * You want to submit jobs to a Spark cluster from Windows: install Sparkflows on an edge node of the cluster instead.

.. note::

   **On Windows**, the TGZ installation does not include the PySpark engine, so AutoML, Prophet, ARIMA, Scikit-learn, Keras/TensorFlow models and other Python-native packages are not available. The Sparkflows web application, workflow execution, and (after the optional Python 3.9 setup) Agents and Polars jobs are available.


Prerequisites
-------------

.. tab-set::
   :sync-group: os

   .. tab-item:: Linux
      :sync: linux

      **Requirements**

      .. list-table::
         :widths: 25 75
         :header-rows: 1

         * - Requirement
           - Details
         * - Linux version
           - CentOS 7, Ubuntu 20.04, 22.04 or 24.04, or RHEL 8.
         * - Memory
           - 8 GB RAM or more (16 GB or more recommended).
         * - Java
           - JDK 17, with ``JAVA_HOME`` set and ``java`` on the ``PATH``.
         * - Spark cluster (optional)
           - Spark 3.X on the cluster, only if Sparkflows will submit jobs to a cluster.
         * - Python 3.9 (optional)
           - Only to run the PySpark engine.

      **Install Java 17**

      Check whether JDK 17 is already installed:

      .. code-block:: bash

         java -version

      If the output shows version 17, go on to the installation. Otherwise install it. Download from https://jdk.java.net/17 or use your package manager:

      .. code-block:: bash

         # Ubuntu
         sudo apt install openjdk-17-jdk -y

         # CentOS / RHEL (run as root, or with sudo)
         sudo yum -y update
         sudo yum install java-17-openjdk-devel -y

      Set ``JAVA_HOME``. For example, add these lines to ``~/.bash_profile`` (the path depends on how Java was installed):

      .. code-block:: bash

         export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
         export PATH=$JAVA_HOME/bin:$PATH

      Run ``java -version`` again. It should show version 17:

      .. figure:: ../../_assets/aws/aws-deployment/java17.png
         :alt: java -version showing Java 17
         :width: 60%

      **Ubuntu only**

      Run the command below, and when asked, select **No**:

      .. code-block:: bash

         sudo dpkg-reconfigure dash

      **References**

      * `Install Java on CentOS and Fedora <https://www.digitalocean.com/community/tutorials/how-to-install-java-on-centos-and-fedora>`_
      * `OpenJDK download <https://openjdk.java.net/install/>`_
      * `Install OpenJDK on Ubuntu <https://docs.datastax.com/en/jdk-install/doc/jdk-install/installOpenJdkDeb.html>`_

   .. tab-item:: macOS
      :sync: macos

      **Requirements**

      .. list-table::
         :widths: 25 75
         :header-rows: 1

         * - Requirement
           - Details
         * - macOS version
           - A macOS release that is not older than one year.
         * - Memory
           - 8 GB RAM or more.
         * - Java
           - JDK 17, with ``JAVA_HOME`` set and ``java`` on the ``PATH``.
         * - Python 3.9 (optional)
           - Only to run Python and PySpark.

      **Install Java 17**

      Check whether JDK 17 is already installed, in the **Terminal** app:

      .. code-block:: bash

         java -version

      If the output shows version 17, go on to the installation. Otherwise install it in one of these ways:

      * Download the **DMG** file from https://www.oracle.com/java/technologies/downloads/#java17-mac and install it by double-clicking it.
      * Or, with Homebrew:

        .. code-block:: bash

           brew install openjdk@17

      Then set ``JAVA_HOME`` and put Java on your ``PATH``. Run ``java -version`` again to confirm that it shows version 17.

   .. tab-item:: Windows
      :sync: windows

      Check these requirements and install the required components before you install Sparkflows.

      **Requirements Summary**


      .. list-table::
         :widths: 25 15 60
         :header-rows: 1

         * - Component
           - Needed
           - Details
         * - Windows
           - Required
           - 64-bit Windows 10 or Windows 11.
         * - Memory
           - Required
           - 8 GB RAM minimum; 16 GB recommended.
         * - Disk space
           - Required
           - About 10 GB free: about 2.5 GB for the download, plus the extracted installation and the Python engine environment.
         * - Java
           - Required
           - JDK 17, 64-bit, with ``JAVA_HOME`` set and ``java`` on the ``PATH``. See the Java steps below.
         * - winutils.exe and hadoop.dll
           - Required to run workflows
           - Hadoop native components that Sparkflows uses to read and write files when it runs workflows on Windows. The web application starts without them, but workflows that read or write files fail. See the winutils step below.
         * - Microsoft C Runtime
           - Required to run workflows
           - Needed by ``hadoop.dll``. See the Microsoft C Runtime step below.
         * - Python 3.9
           - Optional
           - Only to run **Agents** and **Polars** jobs. 64-bit Python, version 3.9.2 or later and below 3.10. See the Python 3.9 step below.


      **Install Java 17**


      #. Check whether JDK 17 is already installed. Open a Command Prompt and run::

             java -version

         If the output shows version 17, skip to **Set JAVA_HOME and PATH**. If the command is not found, or shows another version, continue with the steps below.

         .. figure:: ../../_assets/installation/check-java-installed.png
            :alt: Java is not installed
            :width: 60%

      #. Download JDK 17 for Windows from https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html. On that page, find **Windows x64 Installer** and download the **.exe** file. Sign in to an Oracle account when prompted; create one if needed.

      #. Run the downloaded **.exe** file to start the JDK installation.

         .. figure:: ../../_assets/installation/install-wizard-jdk.png
            :alt: JDK installation wizard
            :width: 60%

      #. Click **Next**. Keep the default installation folder, and click **Next** again.

         .. figure:: ../../_assets/installation/installation-path-jdk.png
            :alt: JDK installation folder
            :width: 60%

      #. When the installation completes, click **Close**.

         .. figure:: ../../_assets/installation/close-jdk.png
            :alt: JDK installation complete
            :width: 60%

      **Set JAVA_HOME and PATH**


      #. Add a system environment variable ``JAVA_HOME`` set to the JDK installation folder, for example ``C:\Program Files\Java\jdk-17``.

         .. figure:: ../../_assets/installation/java_home.png
            :alt: JAVA_HOME environment variable
            :width: 60%

      #. Add ``%JAVA_HOME%\bin`` to the system ``PATH`` variable.

         .. figure:: ../../_assets/installation/path_env.png
            :alt: PATH environment variable
            :width: 60%

      #. Open a **new** Command Prompt, so that it picks up the new variables.

      If more than one Java version is installed, make sure ``%JAVA_HOME%\bin`` comes before the other Java folders in ``PATH``.


      **Install winutils.exe and hadoop.dll**


      Sparkflows uses Hadoop libraries to read and write files when it runs workflows. On Windows, these need two native files, ``winutils.exe`` and ``hadoop.dll``, in a Hadoop folder. Install them before you run workflows.

      #. Create the folder ``C:\hadoop\bin``.

         .. figure:: ../../_assets/installation/create-bin_directory.PNG
            :alt: hadoop bin folder
            :width: 60%

      #. Download ``winutils.exe`` from https://sparkflows-release.s3.amazonaws.com/fire/winutils.exe and save it as ``C:\hadoop\bin\winutils.exe``.

         .. figure:: ../../_assets/installation/winutils.PNG
            :alt: winutils.exe in the hadoop bin folder
            :width: 60%

      #. Download ``hadoop.dll`` for Hadoop 3.3.x from https://github.com/kontext-tech/winutils/blob/master/hadoop-3.3.0/bin/hadoop.dll and save it as ``C:\hadoop\bin\hadoop.dll``.

      #. Add a system environment variable ``HADOOP_HOME`` set to ``C:\hadoop``.

         .. figure:: ../../_assets/installation/hadoop_environment.PNG
            :alt: HADOOP_HOME environment variable
            :width: 60%

      #. Add ``%HADOOP_HOME%\bin`` to the system ``PATH`` variable. Windows loads ``hadoop.dll`` from the folders in ``PATH``, so it does not need to be copied anywhere else.

         .. figure:: ../../_assets/installation/hadoop_environment_path.PNG
            :alt: PATH with HADOOP_HOME
            :width: 60%


      **Install the Microsoft C Runtime**


      Download and install the Microsoft Visual C++ Redistributable for your system architecture (x64 for 64-bit Windows) from https://www.microsoft.com/en-us/download/details.aspx?id=40784. The Hadoop native components need it.


      **Install Python 3.9 (Optional)**


      Install Python only if you will run **Agents** or **Polars** jobs. Sparkflows itself does not need it.

      * Install **64-bit** Python 3.9, version 3.9.2 or later and below 3.10. Python 3.9.0, 3.9.1 and 3.10 or later are not supported. Download it from https://www.python.org/downloads/windows/, for example `Python 3.9.13 64-bit <https://www.python.org/ftp/python/3.9.13/python-3.9.13-amd64.exe>`_.
      * On Windows on ARM, install the **x64** build of Python. It runs under the built-in emulation.
      * Visual Studio C++ Build Tools and Windows Developer Mode are **not** required.

      Sparkflows creates its own Python environment from this Python when you enable Agents and Polars (see *Python engine and Agents* below).


      **Verify the Prerequisites**


      Open a **new** Command Prompt and run each check:

      .. list-table::
         :widths: 35 65
         :header-rows: 1

         * - Command
           - Expected result
         * - ``java -version``
           - Shows version ``17``, and ``64-Bit`` in the last line.
         * - ``where java``
           - The first line is inside your ``JAVA_HOME`` folder.
         * - ``echo %JAVA_HOME%``
           - The JDK 17 installation folder.
         * - ``echo %HADOOP_HOME%``
           - ``C:\hadoop``
         * - ``where winutils``
           - ``C:\hadoop\bin\winutils.exe``
         * - ``dir C:\hadoop\bin\hadoop.dll``
           - Lists ``hadoop.dll``.
         * - ``py -3.9 --version`` (optional)
           - ``Python 3.9.x``, with ``x`` 2 or later. Only needed for Agents and Polars.

      .. figure:: ../../_assets/installation/java_version.png
         :alt: java -version output
         :width: 60%



Install Sparkflows
------------------

.. tab-set::
   :sync-group: os

   .. tab-item:: Linux
      :sync: linux

      Sparkflows stores its metadata in a database. These steps use the built-in **H2** database, for a quick start. For a production-grade installation use MySQL, Microsoft SQL Server or Aurora MySQL instead; see :doc:`/installation/configuration/database/index`.

      **1. Download and unpack**

      Download the Sparkflows **TGZ** file from https://www.sparkflows.io/download. To download it on the Linux machine, copy the download link and use ``wget``:

      .. code-block:: bash

         wget https://sparkflows-release.s3.amazonaws.com/fire/rel-3.1.0/3/fire-3.x.y_spark_3.5.2.tgz

      If ``wget`` is missing, install it with ``sudo yum -y install wget`` (CentOS) or ``sudo apt-get install wget`` (Ubuntu).

      Unpack it, and go into the new folder:

      .. code-block:: bash

         tar xvf fire-3.x.y_spark_3.5.2.tgz
         cd fire-3.x.y_spark_3.5.2

      **2. Create the database**

      .. code-block:: bash

         ./create-h2-db.sh

      **3. Start Sparkflows**

      .. code-block:: bash

         ./run-fire-server.sh start

      **4. Open Sparkflows and sign in**

      Open one of these addresses in your browser:

      .. code-block:: text

         http://localhost:8080  or  http://<machine_name>:8080     (HTTP)
         https://localhost:8443  or  https://<machine_name>:8443   (HTTPS)

      Sign in with ``admin/admin``, ``analyst/analyst`` or ``business/business``.

      .. note::

         Sparkflows uses ports 8080 (HTTP) and 8443 (HTTPS) by default. To change them, edit ``conf/application.properties`` in the Sparkflows folder.

   .. tab-item:: macOS
      :sync: macos

      Sparkflows can run with the built-in **H2** database or with MySQL. These steps use H2, which is the easiest to set up. For production, MySQL is recommended; see :doc:`/installation/configuration/database/index`.

      **1. Download and unpack**

      Download the Sparkflows **TGZ** file from https://www.sparkflows.io/download. Create a folder named ``sparkflows``, copy the file into it, and unpack it:

      .. code-block:: bash

         mkdir sparkflows
         cp fire-3.x.y_spark_3.5.2.tgz sparkflows
         cd sparkflows
         tar xvf fire-3.x.y_spark_3.5.2.tgz
         cd fire-3.x.y_spark_3.5.2

      **2. Create the database**

      .. code-block:: bash

         ./create-h2-db.sh

      **3. Start Sparkflows**

      .. code-block:: bash

         ./run-fire-server.sh start

      **4. Open Sparkflows and sign in**

      Open one of these addresses in your browser:

      .. code-block:: text

         http://localhost:8080     (HTTP)
         https://localhost:8443    (HTTPS)

      Sign in with ``admin/admin``, ``analyst/analyst`` or ``business/business``.

   .. tab-item:: Windows
      :sync: windows

      All commands in this tab are run in a **Command Prompt**, from the Sparkflows installation folder.


      **Sparkflows Processes**


      A Sparkflows installation on Windows runs these processes:

      .. list-table::
         :widths: 24 26 14 36
         :header-rows: 1

         * - Process
           - Script
           - Default port
           - Used for
         * - Sparkflows web server
           - ``run-fire-server.bat``
           - 8080
           - The Sparkflows web application
         * - Sparkflows helper process
           - ``run-fire.bat``
           - 8081
           - Running workflows
         * - Polars engine
           - ``run-fire-polars.bat``
           - 8089
           - Running Polars jobs
         * - Agent engine
           - ``run-fire-agent.bat``
           - 8200
           - Running Agents



      **Step 1 : Download and Extract Sparkflows**


      #. Download the Sparkflows TGZ file from https://www.sparkflows.io/download.

      #. Extract it into a folder that your Windows user can write to, such as your user folder (``%USERPROFILE%``, for example ``C:\Users\<user>``). This creates a folder such as ``C:\Users\<user>\fire-3.X.Y_spark_3.5.2``, the **installation folder**.

         .. warning:: Do not extract Sparkflows into ``C:\Program Files`` or another protected folder. Sparkflows writes logs and files into its installation folder, and fails with permission errors there.

         Windows 10 and 11 can extract the file from a Command Prompt::

             cd %USERPROFILE%
             tar -xzf fire-3.X.Y_spark_3.5.2.tgz

         You can also use a tool such as `7-Zip <https://www.7-zip.org/download.html>`_.

      #. Go to the installation folder::

             cd %USERPROFILE%\fire-3.X.Y_spark_3.5.2

      #. Note the installed version. ``releaseVersion`` in this file is the Sparkflows version::

             type conf\version.txt


      **Step 2 : Set Up the Database**


      Sparkflows stores its users, projects and workflows in a database.

      .. list-table::
         :widths: 20 40 40
         :header-rows: 1

         * - Database
           - When to use it
           - Where the data is
         * - H2 (default)
           - Evaluation, development and single-user use. No setup beyond the command below.
           - ``%USERPROFILE%\firedb.mv.db`` (and ``firedb.trace.db``)
         * - MySQL or PostgreSQL
           - Teams and production use, where the database is managed and backed up separately.
           - On your database server. See :doc:`/installation/configuration/database/index`.

      .. note:: **For production use**, set up MySQL or PostgreSQL now: complete :doc:`/installation/configuration/database/index`, then continue with Step 3. Do not start Sparkflows on H2 and move to another database later.

      To use H2, create the database::

          .\create-h2-db.bat

      The command creates the database tables, or updates them if the database already exists.

      To use MySQL or PostgreSQL, configure ``conf\db.properties`` as described in :doc:`/installation/configuration/database/index`, then run ``.\create-mysql-db.bat`` or ``.\create-postgres-db.bat`` instead.

      Back up the database before changing the database configuration later. See *Upgrade Sparkflows* below for the files to back up.


      **Step 3 : Start Sparkflows**


      #. Start the Sparkflows web server::

             .\run-fire-server.bat start

         If Python 3.9 is installed, this command can also build the Python environment for the Polars and Agent engines the first time it runs. That takes a few minutes. Either way, the web server starts. To set up Agents and Polars, follow *Python engine and Agents* below.

      #. Start the Sparkflows helper process, which runs workflows::

             .\run-fire.bat start

         If the command does not return to the prompt, leave this window open while Sparkflows runs, and open a new Command Prompt in the installation folder for the next commands.

      The web server uses the ports set in ``conf\application.properties`` (``http.port=8080`` and ``https.port=8443``). To use other ports, change them there before starting Sparkflows. See :doc:`/installation/configuration/running-different-port`.


      **Step 4 : Verify Sparkflows Is Running**


      #. Check that both processes are listening on their ports::

             netstat -ano | findstr ":8080 :8081" | findstr LISTENING

         Both ``:8080`` and ``:8081`` should be listed. It can take a few minutes after start for port 8080 to appear.

      #. Check the web server log, ``log\fireserver.log`` in the installation folder. Errors are in ``log\fireserver-error.log``::

             type log\fireserver.log

      #. Open http://localhost:8080 in your browser. Sparkflows is ready when the login page loads.

         To open Sparkflows from another machine, use ``http://<hostname>:8080``, where ``<hostname>`` is the host name or IP address of this machine. Windows Firewall must allow incoming connections on port 8080.

         .. note:: HTTP is not encrypted. Before you make Sparkflows available beyond a trusted internal network, set up HTTPS with a trusted certificate. See :doc:`/installation/configuration/https/index`.

      If a check fails, see *Troubleshooting* below.


      **Step 5 : Log In and Secure Sparkflows**


      #. Log in with the default user ``admin`` / ``admin``.
      #. **Change the default password right away**: open the user menu at the top right, then **User Profile -> Change Password**.

      .. warning:: Change the ``admin`` password before other people can reach this machine, and before you allow access to port 8080 through Windows Firewall. Anyone who can reach the port can try the default login.

      New users can be added under **Administration -> Users**.



Python engine and Agents (optional)
-----------------------------------

Sparkflows comes with a Java engine and a Python engine.

.. tab-set::
   :sync-group: os

   .. tab-item:: Linux
      :sync: linux

      Following the steps above starts Sparkflows with the Java engine only. To also use the Python machine-learning libraries, install the Python engine:

      * On Ubuntu: :doc:`/installation/configuration/python-install-ubuntu`
      * On RedHat and CentOS: :doc:`/installation/configuration/python-install-redhat-centos`

   .. tab-item:: macOS
      :sync: macos

      Following the steps above starts Sparkflows with the Java engine only. To also use the Python machine-learning libraries, install the Python engine: :doc:`/installation/configuration/python-install-macos`.

   .. tab-item:: Windows
      :sync: windows

      Agents and Polars jobs run on two engines that use a Python environment, ``engine-venv``, in the installation folder. This needs Python 3.9; see *Prerequisites* above.

      #. **Create the Python environment.** Run this from the installation folder. If ``engine-venv`` already exists, the script recreates it::

             .\install-fire-python.bat

         The script finds Python 3.9, creates ``engine-venv``, installs the required packages and checks them. It prints ``Done.`` when it completes. It needs internet access to PyPI.

         .. list-table::
            :widths: 30 70
            :header-rows: 1

            * - Option
              - Description
            * - ``--python PATH``
              - The Python 3.9 ``python.exe`` to use, if it is not found automatically. For example: ``.\install-fire-python.bat --python C:\Python39\python.exe``
            * - ``--find-links PATH``
              - Install from a local folder of wheel files instead of PyPI, on machines without internet access.
            * - ``--keep``
              - Reuse the existing ``engine-venv`` instead of recreating it.
            * - ``--dir PATH``
              - The Sparkflows installation folder. Defaults to the folder of the script.

         Running the script again deletes and recreates ``engine-venv``, unless ``--keep`` is used. Stop the Polars and Agent engines first.

      #. **Start the engines**, after the web server is running::

             .\run-fire-polars.bat start
             .\run-fire-agent.bat start

         Each script prints ``Server started (pid <pid>)`` when its engine is running.

      #. **Verify the engines**::

             .\run-fire-polars.bat status
             .\run-fire-agent.bat status

         Each prints ``Running on port <port>``. Engine logs are in the ``log`` folder, for example ``log\agent_<date>.log``.



Start and stop Sparkflows
-------------------------

.. tab-set::
   :sync-group: os

   .. tab-item:: Linux
      :sync: linux

      Run these from the Sparkflows folder.

      .. code-block:: bash

         ./run-fire-server.sh start     # start Sparkflows
         ./run-fire-server.sh stop      # stop Sparkflows

      **Other helpful commands**

      Create a new Linux user, and change its password:

      .. code-block:: bash

         sudo useradd -p password sparkflows
         sudo passwd sparkflows

      Forward traffic from port 443 to Sparkflows' HTTPS port:

      .. code-block:: bash

         sudo firewall-cmd --add-forward-port=port=443:proto=tcp:toport=8443 --permanent
         sudo firewall-cmd --reload

   .. tab-item:: macOS
      :sync: macos

      Run these from the Sparkflows folder.

      .. code-block:: bash

         ./run-fire-server.sh start     # start Sparkflows
         ./run-fire-server.sh stop      # stop Sparkflows

   .. tab-item:: Windows
      :sync: windows

      Run these from the installation folder.

      .. list-table::
         :widths: 22 26 26 26
         :header-rows: 1

         * - Process
           - Start
           - Stop
           - Status
         * - Web server
           - ``.\run-fire-server.bat start``
           - ``.\run-fire-server.bat stop``
           - ``netstat -ano | findstr :8080``
         * - Helper process
           - ``.\run-fire.bat start``
           - ``.\run-fire.bat stop``
           - ``netstat -ano | findstr :8081``
         * - Polars engine
           - ``.\run-fire-polars.bat start``
           - ``.\run-fire-polars.bat stop``
           - ``.\run-fire-polars.bat status``
         * - Agent engine
           - ``.\run-fire-agent.bat start``
           - ``.\run-fire-agent.bat stop``
           - ``.\run-fire-agent.bat status``

      To restart a process, stop it, then start it again.

      To stop all of Sparkflows, stop the engines first, then the helper process and the web server::

          .\run-fire-agent.bat stop
          .\run-fire-polars.bat stop
          .\run-fire.bat stop
          .\run-fire-server.bat stop



Upgrade Sparkflows
------------------

.. tab-set::
   :sync-group: os

   .. tab-item:: Linux
      :sync: linux

      **1. Download and stop**

      Download the new Sparkflows TGZ file from https://www.sparkflows.io/download. Then stop Sparkflows, from the current Sparkflows folder:

      .. code-block:: bash

         ./run-fire-server.sh stop

      **2. Unpack the new release**

      .. code-block:: bash

         tar xvf fire-x.y.z.tgz

      **3. Back up and upgrade the database**

      * If you changed ``conf/db.properties``, copy it from the old folder to the new one.
      * Back up your H2 database files. By default they are in your home directory as ``firedb.mv.db``.
      * If you use MySQL, back up the Sparkflows database in MySQL.
      * Create and upgrade the database schema, from the new Sparkflows folder:

      .. code-block:: bash

         cd <install_dir>/fire-x.y.z
         ./create-h2-db.sh        # if you use the H2 database
         ./create-mysql-db.sh     # if you use MySQL

      **4. Upgrade the Python engine (only if it is installed)**

      .. code-block:: bash

         source env/bin/activate
         pip install -r fire-x.y.z/dist/fire/requirements.txt

      **5. Start the new release**

      .. code-block:: bash

         ./run-fire-server.sh start

   .. tab-item:: macOS
      :sync: macos

      **1. Download and stop**

      Download the new Sparkflows TGZ file from https://www.sparkflows.io/download. Then stop Sparkflows, from the current Sparkflows folder:

      .. code-block:: bash

         ./run-fire-server.sh stop

      **2. Unpack the new release**

      .. code-block:: bash

         tar xvf fire-x.y.z.tgz

      **3. Back up and upgrade the database**

      * If you changed ``conf/db.properties``, copy it from the old folder to the new one.
      * Back up your H2 database files. By default they are in your home directory as ``firedb.mv.db``.
      * If you use MySQL, back up the Sparkflows database in MySQL.
      * Create and upgrade the database schema, from the new Sparkflows folder:

      .. code-block:: bash

         cd <install_dir>/fire-x.y.z
         ./create-h2-db.sh        # if you use the H2 database
         ./create-mysql-db.sh     # if you use MySQL

      **4. Upgrade the Python engine (only if it is installed)**

      .. code-block:: bash

         source env/bin/activate
         pip install -r fire-x.y.z/dist/fire/requirements.txt

      **5. Start the new release**

      .. code-block:: bash

         ./run-fire-server.sh start

   .. tab-item:: Windows
      :sync: windows

      Upgrade Sparkflows on Windows to a new release. The new release is installed in a new folder next to the current one, so you can go back to the current release if something goes wrong.

      All commands in this tab are run in a **Command Prompt**.

      **Before You Upgrade**


      #. **Check the current version.** In the current installation folder, run the command below. ``releaseVersion`` is the installed Sparkflows version::

             cd %USERPROFILE%\fire-3.X.Y_spark_3.5.2
             type conf\version.txt

      #. **Check the upgrade path.** Read the :doc:`/release-notes/index` for the versions between your current version and the new one, for any upgrade notes.

      #. **Write down the current installation folder**, for example ``C:\Users\<user>\fire-3.X.Y_spark_3.5.2``. You need it to copy your settings, and to roll back.


      **Step 1 : Stop Sparkflows**


      #. In the current installation folder, stop all Sparkflows processes::

             .\run-fire-agent.bat stop
             .\run-fire-polars.bat stop
             .\run-fire.bat stop
             .\run-fire-server.bat stop

      #. Check that nothing is still listening on the Sparkflows ports. The command should print nothing::

             netstat -ano | findstr ":8080 :8081 :8089 :8200" | findstr LISTENING


      **Step 2 : Back Up**


      Make a dated backup of the database and the configuration. In the commands below, replace ``YYYY-MM-DD`` with today's date, for example ``2026-01-31``.

      #. Create the backup folder::

             mkdir %USERPROFILE%\sparkflows-backup-YYYY-MM-DD

      #. Back up the H2 database. The files are in your user folder::

             copy %USERPROFILE%\firedb.* %USERPROFILE%\sparkflows-backup-YYYY-MM-DD\

         If you use MySQL or PostgreSQL, back up that database with your usual database backup tools instead.

      #. Back up the configuration of the current installation::

             xcopy /E /I %USERPROFILE%\fire-3.X.Y_spark_3.5.2\conf %USERPROFILE%\sparkflows-backup-YYYY-MM-DD\conf

      #. Check that the backup folder contains ``firedb.mv.db`` (for H2) and the ``conf`` folder::

             dir %USERPROFILE%\sparkflows-backup-YYYY-MM-DD


      **Step 3 : Install the New Release**


      #. Download the new Sparkflows TGZ file from https://www.sparkflows.io/download.

      #. Extract it into your user folder, next to the current installation. Replace ``3.A.B`` with the new version::

             cd %USERPROFILE%
             tar -xzf fire-3.A.B_spark_3.5.2.tgz

         This creates a new installation folder, for example ``%USERPROFILE%\fire-3.A.B_spark_3.5.2``. Leave the current installation folder as it is.

      #. Apply your settings to the new release. Compare each file below in the old and new installation's ``conf`` folders, and make your changes again in the new one. Do not copy the whole ``conf`` folder over: a new release can add or change settings.

         .. list-table::
            :widths: 35 65
            :header-rows: 1

            * - File in ``conf``
              - Settings to carry over
            * - ``db.properties``
              - The database connection, if you use MySQL or PostgreSQL.
            * - ``application.properties``
              - Ports (``http.port``, ``https.port``), and any engine or other settings you changed.
            * - ``keystore.properties`` and ``keystore.jks``
              - Your HTTPS certificate and its password, if you set up HTTPS. Copy your ``keystore.jks`` file as it is.
            * - ``sso.saml.properties``, ``ping.sso.saml.properties``, ``ldap.properties``
              - Single sign-on (SAML) and LDAP authentication settings, if you use them.
            * - ``aes-key.txt``
              - Copy this file from the old installation as it is.


      **Step 4 : Update the Database**


      In the new installation folder, update the database tables for the new release::

          cd %USERPROFILE%\fire-3.A.B_spark_3.5.2
          .\create-h2-db.bat

      With MySQL or PostgreSQL, run ``.\create-mysql-db.bat`` or ``.\create-postgres-db.bat`` instead.


      **Step 5 : Start the New Release**


      #. Start the web server and the helper process from the new installation folder::

             .\run-fire-server.bat start
             .\run-fire.bat start

         If the command does not return to the prompt, leave this window open while Sparkflows runs, and open a new Command Prompt in the installation folder for the next commands.

      #. **Set up Agents and Polars.** The new installation folder does not contain ``engine-venv``, so create it, then start the engines:

         #. Create the Python environment::

                .\install-fire-python.bat

            The script prints ``Done.`` when it completes.

         #. Start the engines::

                .\run-fire-polars.bat start
                .\run-fire-agent.bat start

         #. Check that both engines are running. Each prints ``Running on port <port>``::

                .\run-fire-polars.bat status
                .\run-fire-agent.bat status

         See *Python engine and Agents* below for the script options.


      **Step 6 : Verify the Upgrade**


      Check each item before you remove the old release:

      #. http://localhost:8080 opens the Sparkflows login page, and you can log in with your existing user.
      #. ``type conf\version.txt`` in the new installation folder shows the new ``releaseVersion``.
      #. ``log\fireserver-error.log`` in the new installation folder has no new errors.
      #. Your projects and workflows are listed.
      #. A small workflow runs successfully.
      #. Your connections, for example to databases or LLM providers, still connect.
      #. If you use Agents or Polars, both engines show ``Running on port <port>``.

      When everything works, you can delete the old installation folder. Keep the backup folder until you are sure you do not need to roll back.


      **Roll Back**


      If the upgrade does not work, go back to the previous release:

      #. Stop all processes in the **new** installation folder, as in Step 1 above.

      #. Restore the database from the backup::

             copy /Y %USERPROFILE%\sparkflows-backup-YYYY-MM-DD\firedb.* %USERPROFILE%\

         With MySQL or PostgreSQL, restore the database from your database backup instead.

      #. Start Sparkflows from the **old** installation folder::

             cd %USERPROFILE%\fire-3.X.Y_spark_3.5.2
             .\run-fire-server.bat start
             .\run-fire.bat start

         If the prompt does not come back after ``.\run-fire.bat start``, leave that window open, and use a new Command Prompt for the next steps.

      #. Verify as in Step 6 above.



Troubleshooting
---------------

.. tab-set::
   :sync-group: os

   .. tab-item:: Linux
      :sync: linux

      Run these checks first:

      .. list-table::
         :widths: 40 60
         :header-rows: 1

         * - Problem
           - What to check
         * - Sparkflows does not start
           - ``java -version`` shows version 17 and ``echo $JAVA_HOME`` points to JDK 17.
         * - The page does not open
           - Wait a few minutes after starting, then check that port 8080 is listening: ``lsof -i :8080``.
         * - Port 8080 is already in use
           - Stop the other program, or change the port in ``conf/application.properties``. See :doc:`/installation/configuration/running-different-port`.
         * - Errors about missing database tables
           - Stop Sparkflows, run ``./create-h2-db.sh`` (or ``./create-mysql-db.sh``) in the Sparkflows folder, then start again.

      Look at the log files in the ``log`` folder of the Sparkflows folder for the exact error.

   .. tab-item:: macOS
      :sync: macos

      Run these checks first:

      .. list-table::
         :widths: 40 60
         :header-rows: 1

         * - Problem
           - What to check
         * - Sparkflows does not start
           - ``java -version`` shows version 17 and ``echo $JAVA_HOME`` points to JDK 17.
         * - The page does not open
           - Wait a few minutes after starting, then check that port 8080 is listening: ``lsof -i :8080``.
         * - Port 8080 is already in use
           - Stop the other program, or change the port in ``conf/application.properties``. See :doc:`/installation/configuration/running-different-port`.
         * - Errors about missing database tables
           - Stop Sparkflows, run ``./create-h2-db.sh`` (or ``./create-mysql-db.sh``) in the Sparkflows folder, then start again.

      Look at the log files in the ``log`` folder of the Sparkflows folder for the exact error.

   .. tab-item:: Windows
      :sync: windows

      Find the symptom you see, run the check, and apply the fix. All commands in this tab are run in a **Command Prompt**, from the Sparkflows installation folder unless shown otherwise.

      **Where to Find the Logs**


      All logs are in the ``log`` folder of the installation folder.

      .. list-table::
         :widths: 35 65
         :header-rows: 1

         * - Log file
           - Contents
         * - ``log\fireserver.log``
           - The Sparkflows web server.
         * - ``log\fireserver-error.log``
           - Errors from the web server.
         * - ``log\fire_<date>.log``
           - The helper process, which runs workflows.
         * - ``log\agent_<date>.log``, ``log\polars_<date>.log``
           - The Agent and Polars engines.

      To see the latest lines of a log, for example the last 50 lines of the web server error log::

          powershell -Command "Get-Content log\fireserver-error.log -Tail 50"

      To ask Sparkflows support for help, send:

      * The ``log`` folder.
      * ``conf\version.txt``.
      * The exact error message, and the steps that led to it.

      Do not send the rest of the ``conf`` folder: files such as ``db.properties``, ``keystore.properties``, ``keystore.jks`` and ``aes-key.txt`` contain passwords and keys. If support asks for a configuration file, remove passwords from it first.


      **Sparkflows Does Not Start**


      .. list-table::
         :widths: 22 22 26 30
         :header-rows: 1

         * - Symptom
           - Likely cause
           - Check
           - Fix
         * - ``Could not create Java Virtual Machine`` when starting
           - 32-bit Java, or a Java version other than 17.
           - ``java -version`` shows version 17 and ``64-Bit``.
           - Install 64-bit JDK 17. See *Prerequisites* above.
         * - ``'java' is not recognized``, or the wrong Java version starts
           - ``JAVA_HOME`` or ``PATH`` does not point to JDK 17.
           - ``echo %JAVA_HOME%`` and ``where java``. The first ``java`` listed must be in the JDK 17 folder.
           - Fix ``JAVA_HOME`` and ``PATH``, then open a **new** Command Prompt.
         * - Port 8080 never starts listening
           - The web server failed during startup.
           - Read the latest lines of the logs: ``powershell -Command "Get-Content log\fireserver-error.log -Tail 50"``, then the same for ``log\fireserver.log``.
           - Fix the error shown in the log, then start the web server again.
         * - ``Access is denied`` or other permission errors in the logs
           - Sparkflows is in a protected folder such as ``C:\Program Files``.
           - Check the path of the installation folder.
           - Extract Sparkflows into your user folder (``%USERPROFILE%``) instead. See *Install Sparkflows* above.
         * - The web server does not start because port 8080 is in use
           - Another application, or another copy of Sparkflows, is using the port.
           - See :ref:`Find what is using a port <tgz-win-port>`.
           - Stop that application, or change ``http.port`` in ``conf\application.properties``. See :doc:`/installation/configuration/running-different-port`.
         * - Database errors such as ``Database may be already in use`` at startup
           - Another copy of Sparkflows is already using the H2 database (``%USERPROFILE%\firedb.mv.db``).
           - ``netstat -ano | findstr ":8080 :8081" | findstr LISTENING`` shows another Sparkflows still running.
           - Stop all Sparkflows processes, then start again.
         * - Database errors that a table is missing
           - The database tables were not created or not updated for this release.
           - Check whether ``.\create-h2-db.bat`` was run in this installation folder.
           - Stop Sparkflows, run ``.\create-h2-db.bat``, then start again.


      **Cannot Open Sparkflows in the Browser**


      .. list-table::
         :widths: 22 22 26 30
         :header-rows: 1

         * - Symptom
           - Likely cause
           - Check
           - Fix
         * - http://localhost:8080 does not load
           - The web server is still starting, or has stopped.
           - ``netstat -ano | findstr :8080 | findstr LISTENING`` shows nothing.
           - Wait a few minutes after start. If nothing is listening, see *Sparkflows Does Not Start* above.
         * - Sparkflows opens on this machine but not from other machines
           - Windows Firewall blocks port 8080, or the wrong address is used.
           - Open ``http://<hostname>:8080`` from the other machine, using this machine's host name or IP address.
           - Allow incoming connections on port 8080 in Windows Firewall.
         * - The login page opens, but workflows do not run
           - The helper process is not running.
           - ``netstat -ano | findstr :8081 | findstr LISTENING`` shows nothing.
           - Start it with ``.\run-fire.bat start``, and check ``log\fire_<date>.log``. If the prompt does not come back after the command, leave that window open while Sparkflows runs, and use a new Command Prompt.


      **Workflows Fail**


      .. list-table::
         :widths: 22 22 26 30
         :header-rows: 1

         * - Symptom
           - Likely cause
           - Check
           - Fix
         * - ``java.io.IOException: (null) entry in command string: null chmod 0644`` when saving files
           - ``winutils.exe`` is missing or not found.
           - ``echo %HADOOP_HOME%`` shows ``C:\hadoop``, and ``where winutils`` shows ``C:\hadoop\bin\winutils.exe``.
           - Set up ``winutils.exe``. See *Prerequisites* above. Then restart Sparkflows from a new Command Prompt.
         * - ``java.lang.UnsatisfiedLinkError: org.apache.hadoop.io.nativeio.NativeIO$Windows.access0``
           - ``hadoop.dll`` is missing, not on ``PATH``, or does not match Hadoop 3.3.x. The Microsoft C Runtime may also be missing.
           - ``dir C:\hadoop\bin\hadoop.dll``, and check that ``PATH`` contains ``%HADOOP_HOME%\bin``.
           - Install ``hadoop.dll`` for Hadoop 3.3.x and the Microsoft C Runtime. See *Prerequisites* above. Then restart Sparkflows from a new Command Prompt.


      **Agents and Polars**


      .. list-table::
         :widths: 22 22 26 30
         :header-rows: 1

         * - Symptom
           - Likely cause
           - Check
           - Fix
         * - ``error: no CPython >=3.9.2,<3.10 found.``
           - Python 3.9.2 or later (below 3.10) is not installed, or is not found.
           - ``py -3.9 --version``
           - Install 64-bit Python 3.9. If it is installed but not found, run ``.\install-fire-python.bat --python C:\path\to\python.exe``.
         * - ``error: this is a native ARM64 Python, which Fire cannot use.``
           - A native ARM64 Python is installed on Windows on ARM.
           - The error message itself.
           - Install the **x64** build of Python 3.9, for example https://www.python.org/ftp/python/3.9.13/python-3.9.13-amd64.exe, and run ``.\install-fire-python.bat`` again, with ``--python`` if needed.
         * - ``error: dependency install failed.``
           - PyPI cannot be reached, or a package is not available for this Python version or platform.
           - Open https://pypi.org from this machine. Check that the Python used is 64-bit Python 3.9.
           - Set ``HTTP_PROXY`` and ``HTTPS_PROXY`` if a proxy is required. On machines without internet access, use ``.\install-fire-python.bat --find-links C:\path\to\wheels``. Do not install Visual Studio C++ Build Tools; they are not needed.
         * - ``ERROR: engine venv not found at engine-venv\Scripts\python.exe``
           - ``engine-venv`` has not been created in this installation folder. This is expected after an upgrade.
           - ``dir engine-venv\Scripts\python.exe``
           - Run ``.\install-fire-python.bat``, then stop and start the web server.
         * - ``ERROR: server is not listening on port 8089 after 5 seconds.`` (or 8200)
           - The engine failed to start, or another process uses the port.
           - Read the Python error printed above the message. See :ref:`Find what is using a port <tgz-win-port>`.
           - Fix the error shown, or free the port.
         * - Re-running ``install-fire-python.bat``, or deleting ``engine-venv``, fails because files are in use
           - A running engine keeps files in ``engine-venv`` locked.
           - ``.\run-fire-polars.bat status`` and ``.\run-fire-agent.bat status``
           - Stop both engines with ``.\run-fire-agent.bat stop`` and ``.\run-fire-polars.bat stop``, then try again.


      **Upgrade Problems**


      .. list-table::
         :widths: 22 22 26 30
         :header-rows: 1

         * - Symptom
           - Likely cause
           - Check
           - Fix
         * - The new release does not start, or shows database errors
           - The database was not updated for the new release.
           - Check whether ``.\create-h2-db.bat`` was run in the **new** installation folder.
           - Stop Sparkflows, run ``.\create-h2-db.bat`` in the new installation folder, then start again.
         * - Settings, such as the port, are back to their defaults after the upgrade
           - The new release has its own ``conf`` folder.
           - Compare the ``conf`` folders of the old and new installation folders.
           - Make your changes again in the new ``conf`` folder.
         * - The upgrade cannot be fixed
           - —
           - —
           - Roll back to the previous release. See *Roll Back* in the upgrade steps.



      .. _tgz-win-port:

      **Find What Is Using a Port**


      #. Find the process ID (PID) that is listening on the port, for example 8080. The PID is the last number on the line::

             netstat -ano | findstr :8080 | findstr LISTENING

      #. Find out which program it is. Replace ``<pid>`` with the number from the previous step::

             tasklist /FI "PID eq <pid>"

      #. If it is a Sparkflows process (``java.exe`` or ``python.exe`` started from the installation folder), stop it with its own script, for example ``.\run-fire-server.bat stop``. If it is another program, close that program, or change the Sparkflows port instead.

      #. Only if the process cannot be stopped any other way, end it::

             taskkill /PID <pid> /F

