Step 1: Install and Set Up
==========================

This page takes you from the Sparkflows website to Sparkflows running on your
Mac, with you signed in. It uses the **DMG installer**, the easiest way to
install on a laptop: it checks your Mac, downloads Sparkflows, and starts it
for you.

.. contents:: On this page
   :local:
   :depth: 1

What you need on your Mac
-------------------------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - You need
     - Notes
   * - A Mac
     - A recent macOS release.
   * - 8 GB of RAM or more
     - 16 GB is recommended.
   * - About 10 GB of free disk space
     - The download is about 2.7 GB, and it is unpacked on your disk.
   * - Python 3.9 to 3.14
     - Sparkflows uses it for agents and Python features. The installer
       checks for it before it downloads anything.
   * - An internet connection
     - The installer downloads Sparkflows while it runs.

You do **not** need to install Java first. The DMG installer brings its own
Java 17.

Get the installer from the website
----------------------------------

#. Go to `www.sparkflows.ai <https://www.sparkflows.ai>`_ and click
   **Download** at the top right, or **Try For Free**.

#. Fill in the **Download Sparkflows** form and click **Submit**. Sparkflows is
   free forever for 3 users.

   .. figure:: ../_assets/getting-started-laptop/01-download-form.png
      :alt: The Download Sparkflows form on sparkflows.ai
      :width: 90%

#. On **Select Your Operating System**, click **Instructions & Download**
   under **macOS**.

   .. figure:: ../_assets/getting-started-laptop/02-select-system.png
      :alt: The Select Your Operating System page with macOS, Windows, Linux and Docker
      :width: 90%

#. Under **Option 1 - Using Sparkflows DMG Installer**, click **Download DMG
   installer**. This downloads ``sparkflows-installer.dmg`` (about 70 MB).

   .. figure:: ../_assets/getting-started-laptop/03-mac-download-options.png
      :alt: The three Mac install options, with Download DMG installer under Option 1
      :width: 90%

   .. note::

      Options 2 and 3 install the same product. Option 2 (TGZ) is for people
      who prefer the Terminal; see :doc:`/installation/installation/macos-install/index`.

Install the app
---------------

#. Double-click ``sparkflows-installer.dmg`` in your **Downloads** folder.
   A window opens with the Sparkflows app and your Applications folder.

   .. figure:: ../_assets/getting-started-laptop/04-dmg-window.png
      :alt: The disk image window with the Sparkflows app and the Applications folder
      :width: 50%

#. Drag **Sparkflows** onto **Applications**.

#. Open **Finder** → **Applications** and double-click **Sparkflows**. If macOS
   asks whether to open an app downloaded from the internet, click **Open**.

Run the installer
-----------------

#. The installer opens on its **Dashboard**, which says *Sparkflows isn't
   installed yet*. Click **INSTALL SPARKFLOWS**.

   .. figure:: ../_assets/getting-started-laptop/05a-installer-ready.png
      :alt: The installer Dashboard saying Sparkflows isn't installed yet, with the INSTALL SPARKFLOWS button
      :width: 100%

#. The installer works through six steps on its own. You do not need to type
   anything.

.. figure:: ../_assets/getting-started-laptop/05-installer-steps.png
   :alt: The Sparkflows installer running its six install steps, with the download in progress
   :width: 100%

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Step
     - What it does
   * - **Prerequisites**
     - Checks Java and Python on your Mac.
   * - **Download**
     - Downloads Sparkflows (about 2.7 GB). This is the slow step: it can take
       from a few minutes to an hour, depending on your connection. You can
       pause it and resume it later.
   * - **Unzip**
     - Unpacks Sparkflows into the folder shown at the top (``fire`` in your
       home folder).
   * - **Setup Python venv**
     - Sets up the Python environment Sparkflows uses.
   * - **Create H2 DB**
     - Creates the small database where Sparkflows keeps your projects.
   * - **Start Sparkflows**
     - Starts the Sparkflows server.

If a step fails, click **VIEW INSTALLATION LOGS** to see why, then retry. The
installer continues from the last step that finished.

.. note::

   On a Mac, the PySpark engine is not available. Agents, and workflows and
   apps that run on the Spark engine, work. Workflows and apps that run on the
   PySpark engine do not, and neither do a few machine-learning features
   (AutoML, Prophet, ARIMA, scikit-learn, Keras/TensorFlow). For the full
   product on a laptop, use :doc:`Docker </installation/installation/docker-linux-install>`.

.. note::

   If Sparkflows was installed on this Mac before, the installer keeps the
   database it finds in your home folder (``firedb``), so your earlier
   projects, users and connections are still there.

Open Sparkflows
---------------

#. When all six steps show **Complete** and **Start Sparkflows** shows
   **Running**, click **OPEN IN BROWSER**.

   .. figure:: ../_assets/getting-started-laptop/06-installer-done.png
      :alt: The installer with all six steps complete, Sparkflows running on port 8080, and the OPEN IN BROWSER button
      :width: 100%

   Sparkflows opens at ``http://localhost:8080`` in your web browser. Keep the
   installer open, or open it again later from **Applications**: its
   **Dashboard** starts, stops and restarts Sparkflows, and shows how to sign
   in.

#. Sign in. The **Dashboard** page of the installer shows the username and
   password to use; click them to copy. On a new install, the administrator
   is **admin** with the password **admin**.

   .. figure:: ../_assets/getting-started-laptop/07-sign-in.png
      :alt: The Sparkflows Sign in page with Username and Password fields
      :width: 90%

#. Sparkflows opens on your workspace. The compass icon in the top bar opens
   the **Getting started** guide, which the next pages use.

   .. figure:: ../_assets/getting-started-laptop/10-guide-menu.png
      :alt: The top bar of Sparkflows with the Getting started menu open, showing Start a new guide
      :width: 100%

Next: sample agents
-------------------

:doc:`/getting-started-laptop/load-sample-agents` - try a ready-made agent.

If something goes wrong, see :doc:`/installation/troubleshooting/index`.
