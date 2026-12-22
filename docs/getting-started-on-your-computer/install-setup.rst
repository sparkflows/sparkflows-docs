Step 1: Installation and Setup
==============================

This page takes you from the Sparkflows website to Sparkflows running on your
computer, with you signed in. The Sparkflows installer checks your computer,
downloads Sparkflows, and starts it for you.

.. contents:: On this page
   :local:
   :depth: 1

What you need
-------------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - You need
     - Notes
   * - Windows 10 or 11 (64-bit), or a Mac
     - A recent macOS release on a Mac.
   * - 8 GB of RAM or more
     - 16 GB is recommended.
   * - About 10 GB of free disk space
     - The download is about 2.7 GB, and it is unpacked on your disk.
   * - Python 3.9.2 to 3.14
     - Sparkflows uses it for agents and Polars workflows. The installer
       checks for it. On Windows, if Python is missing, the installer
       downloads a portable Python for Sparkflows.
   * - An internet connection
     - The installer downloads Sparkflows while it runs.

You do **not** need to install Java first. The installer brings its own
Java 17.

Get the installer
-----------------

#. Go to `www.sparkflows.ai <https://www.sparkflows.ai>`_ and click
   **Download** at the top right, or **Try For Free**.

#. Fill in the **Download Sparkflows** form and click **Submit**. Sparkflows is
   free forever for 3 users.

   .. figure:: ../_assets/getting-started-laptop/01-download-form.png
      :alt: The Download Sparkflows form on sparkflows.ai
      :width: 90%

#. On **Select Your Operating System**, click **Instructions & Download**
   under **Windows** or **macOS**.

   .. figure:: ../_assets/getting-started-laptop/02-select-system.png
      :alt: The Select Your Operating System page with macOS, Windows, Linux and Docker
      :width: 90%

#. Download the installer:

   * **Windows**: ``sparkflows-installer.exe``.
   * **Mac**: under **Option 1 - Using Sparkflows DMG Installer**, click
     **Download DMG installer**. This downloads ``sparkflows-installer.dmg``.

   .. figure:: ../_assets/getting-started-laptop/03-mac-download-options.png
      :alt: The three Mac install options, with Download DMG installer under Option 1
      :width: 90%

Then follow the section for your computer.

Install on Windows
------------------

#. Double-click ``sparkflows-installer.exe`` in your **Downloads** folder. If
   Windows warns about the app, click **More info**, then **Run anyway**.

#. The **Sparkflows Setup** wizard opens. Click **Next**, keep the folder it
   suggests, click **Next** again, then **Install**.

   .. figure:: ../_assets/getting-started-laptop/win-01-setup-welcome.png
      :alt: The Welcome to the Sparkflows Setup Wizard page
      :width: 50%

#. When the wizard says **Completed the Sparkflows Setup Wizard**, click
   **Finish**.

   .. figure:: ../_assets/getting-started-laptop/win-02-setup-finish.png
      :alt: The Completed the Sparkflows Setup Wizard page with the Finish button
      :width: 50%

#. Open **Sparkflows** from the shortcut on your desktop or from the **Start**
   menu. It opens on its **Dashboard**, which says *Sparkflows isn't installed
   yet*. Click **INSTALL SPARKFLOWS**.

   .. figure:: ../_assets/getting-started-laptop/win-03-manager-dashboard.png
      :alt: The Sparkflows Dashboard saying Sparkflows isn't installed yet, with the INSTALL SPARKFLOWS button and the system requirements
      :width: 100%

#. The installer works through six steps on its own (see
   :ref:`gs-install-steps`). If it asks which port Sparkflows should run
   on, click **CONTINUE** to keep port 8080.

   .. figure:: ../_assets/getting-started-laptop/win-04-install-download.png
      :alt: The installer downloading Sparkflows, at 97 percent
      :width: 100%

#. When all six steps show **Complete** and **Start Sparkflows** shows
   **Running**, click **OPEN IN BROWSER**.

   .. figure:: ../_assets/getting-started-laptop/win-05-install-done.png
      :alt: The installer with all steps complete, Sparkflows running on port 8080, and the OPEN IN BROWSER button
      :width: 100%

#. Create an empty folder named ``tmp`` at the top of your ``C:`` drive, so
   that you have ``C:\tmp``. Some Polars workflows, such as the sample app in
   :doc:`/getting-started-on-your-computer/load-sample-apps`, write temporary
   files there.

.. note::

   On Windows, the PySpark engine is not available. Agents and Polars
   workflows work. Workflows and apps that run on the PySpark engine do not,
   and neither do a few machine-learning features (AutoML, Prophet, ARIMA,
   scikit-learn, Keras/TensorFlow). For the full product on your computer, use
   :doc:`Docker </installation/installation/docker-windows-install>`.

For more about the Windows installer, see
:doc:`/installation/installation/windows-laptop-desktop-installer`.

Install on a Mac
----------------

#. Double-click ``sparkflows-installer.dmg`` in your **Downloads** folder.
   A window opens with the Sparkflows app and your Applications folder.

   .. figure:: ../_assets/getting-started-laptop/04-dmg-window.png
      :alt: The disk image window with the Sparkflows app and the Applications folder
      :width: 50%

#. Drag **Sparkflows** onto **Applications**.

#. Open **Finder** → **Applications** and double-click **Sparkflows**. If macOS
   asks whether to open an app downloaded from the internet, click **Open**.

#. The installer opens on its **Dashboard**, which says *Sparkflows isn't
   installed yet*. Click **INSTALL SPARKFLOWS**.

   .. figure:: ../_assets/getting-started-laptop/05a-installer-ready.png
      :alt: The installer Dashboard saying Sparkflows isn't installed yet, with the INSTALL SPARKFLOWS button
      :width: 100%

#. The installer works through six steps on its own (see
   :ref:`gs-install-steps`). You do not need to type anything.

   .. figure:: ../_assets/getting-started-laptop/05-installer-steps.png
      :alt: The Sparkflows installer running its six install steps, with the download in progress
      :width: 100%

#. When all six steps show **Complete** and **Start Sparkflows** shows
   **Running**, click **OPEN IN BROWSER**.

   .. figure:: ../_assets/getting-started-laptop/06-installer-done.png
      :alt: The installer with all six steps complete, Sparkflows running on port 8080, and the OPEN IN BROWSER button
      :width: 100%

.. note::

   On a Mac, the PySpark engine is not available. Agents, and workflows and
   apps that run on the Spark or Polars engine, work. Workflows and apps that
   run on the PySpark engine do not. For the full product on your computer, use
   :doc:`Docker </installation/installation/docker-linux-install>`.

Options 2 and 3 on the Mac download page install the same product from the
Terminal; see :doc:`/installation/installation/macos-install/index`.

.. _gs-install-steps:

What the installer does
-----------------------

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Step
     - What it does
   * - **Prerequisites**
     - Checks Java and Python on your computer.
   * - **Download**
     - Downloads Sparkflows (about 2.7 GB). This is the slow step: it can take
       from a few minutes to an hour, depending on your connection. You can
       pause it and resume it later.
   * - **Unzip**
     - Unpacks Sparkflows into the folder shown at the top (``fire`` in your
       home folder).
   * - **Setup Python venv**
     - Sets up the Python environment Sparkflows uses. This takes a few
       minutes.
   * - **Create H2 DB**
     - Creates the small database where Sparkflows keeps your projects.
   * - **Start Sparkflows**
     - Starts the Sparkflows server on port 8080.

If a step fails, click **VIEW INSTALLATION LOGS** to see why, then retry. The
installer continues from the last step that finished.

Keep the installer open, or open it again later: its **Dashboard** starts,
stops and restarts Sparkflows.

Sign in
-------

Sparkflows opens at ``http://localhost:8080`` in your web browser.

#. On a new install, Sparkflows opens on **Welcome to Sparkflows**. Click
   **Set Up Sparkflows**.

   .. figure:: ../_assets/getting-started-laptop/07a-first-time-setup.png
      :alt: The Welcome to Sparkflows first-time setup page with the Set Up Sparkflows button
      :width: 90%

#. Create your administrator account. Keep the username ``admin``, type a
   password with at least 8 characters, including a number, an uppercase
   letter and a special character, and create the account. Keep the password
   somewhere safe.

#. Sign in with that username and password.

   .. figure:: ../_assets/getting-started-laptop/07-sign-in.png
      :alt: The Sparkflows Sign in page with Username and Password fields
      :width: 90%

If Sparkflows was installed on this computer before, it keeps the database it
finds, so your earlier projects, users and connections are still there. It
opens on the Sign in page: sign in with your earlier username and password.

Next: connect a free LLM
------------------------

:doc:`/getting-started-on-your-computer/connect-free-llm`: connect Sparkflows
to Google Gemini or to an open model, for free.

If something goes wrong, see :doc:`/installation/troubleshooting/index`.
