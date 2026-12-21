Step 4: Load Sample Apps
========================

An **app** is a set of pages for business users: they fill in a form, the app
runs a workflow, and they read the result, without seeing the workflow. On
this page you load a ready-made app and look around it.

.. contents:: On this page
   :local:
   :depth: 1

Load a sample app
-----------------

#. Click the compass icon in the top bar, then **Start a new guide**.

#. Click **Just learning**, then **App**, then **Start from a sample**.

#. The guide recommends **QA-Agentic-Apps**, an AI app that writes QA test
   cases from a requirements document. Click **Load sample and start**.

   .. figure:: ../_assets/getting-started-laptop/40-app-samples.png
      :alt: Recommended app samples for Just learning, showing QA-Agentic-Apps with its Load sample and start button
      :width: 90%

   **Browse more app samples** lists every app sample. Turn on **Ready to
   run only** to see the ones whose connections and data are in place.

#. The app is loaded into its own project.

   .. figure:: ../_assets/getting-started-laptop/41-app-sample-ready.png
      :alt: Your sample is ready, with View it, Edit it and Use it
      :width: 90%

   * **Use it** opens the app the way business users see it.
   * **View it** shows its pages and the workflows they run.
   * **Edit it** opens the app builder. The app is your own copy.

Use the app
-----------

#. Click **Use it**. The app opens on its first page, **Introduction**.

   .. figure:: ../_assets/getting-started-laptop/42-app-intro.png
      :alt: The QA-Agentic-App Introduction page describing the QA Test Case Assistant
      :width: 90%

#. Click the **Test Case Generator** tab. This page takes a requirements
   document (text, DOCX or PDF, at least 1 KB). Drop the file in **Upload**,
   click **Upload**, then **Execute**. The test cases appear in the text
   area below.

   .. figure:: ../_assets/getting-started-laptop/43-app-page.png
      :alt: The Test Case Generator page with the Requirement Input description and the Upload area
      :width: 90%

.. note::

   This sample's workflow runs on the PySpark engine, which a Mac installed
   with the DMG installer does not have, so on a Mac its **Execute** does not
   finish. You can still open and explore it. On a Mac, use apps whose
   workflows run on the Spark engine. To run
   every sample, install Sparkflows with
   :doc:`Docker </installation/installation/docker-linux-install>`.

Find the apps later
-------------------

Open the sample's project from **Projects**. To learn more about using apps,
see :doc:`/user-guide/web-app/running-analytics-app`.

Next: your first agent workflow
-------------------------------

:doc:`/getting-started-laptop/build-first-agent-workflow`: build an agent as a
workflow of nodes and run it.
