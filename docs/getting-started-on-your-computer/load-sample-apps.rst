Step 5: Load Sample Apps
========================

An **app** is a set of pages for business users: they fill in a form, the app
runs a workflow, and they read the result, without seeing the workflow. On
this page you load a ready-made app and use it.

The sample is **Loan-Origination-Agent**. Its app, **Loan Origination -
Underwrite**, takes a loan applicant's ID and returns an AI decision:
APPROVE, CONDITIONAL or DECLINE. Its workflow runs on the Polars engine and
uses your ``LLM-Connection``, so it runs on your computer.

.. contents:: On this page
   :local:
   :depth: 1

Load the sample app
-------------------

#. Click the compass icon in the top bar, then **Start a new guide**.

#. Click **Just learning**, then **App**, then **Start from a sample**.

#. Click **Browse more app samples**. Under **All app samples**, choose
   **All industries** and type ``Loan Origination`` in the search box. Click
   **Select** next to **Loan-Origination-Agent**.

   .. figure:: ../_assets/getting-started-laptop/40-app-sample-search.png
      :alt: All app samples filtered to All industries and searched for Loan Origination, showing Loan-Origination-Agent with its Select button
      :width: 90%

#. The app is loaded into its own project, and the guide says it is ready to
   use.

   * **Use it** opens the app the way business users see it.
   * **View it** shows its pages and the workflows they run.
   * **Edit it** opens the app builder. The app is your own copy.

Use the app
-----------

#. Click **Use it**. The app opens on its **Underwrite** page, with the
   applicant ID ``APP-2001`` filled in.

   .. figure:: ../_assets/getting-started-laptop/42-loan-app-form.png
      :alt: The Loan Origination - Underwrite app with the Applicant ID field set to APP-2001 and the Underwrite button
      :width: 90%

#. Click **Underwrite**. The app runs its workflow: it reads the applicant's
   record, checks credit score, income and debt-to-income ratio, and asks the
   LLM for a decision. After a few seconds the **Underwriting Decision**
   appears, with the reasoning and the next step.

   .. figure:: ../_assets/getting-started-laptop/43-loan-app-result.png
      :alt: The Underwriting Decision card for Alicia Romero, APP-2001, marked APPROVE, with credit score, DTI, income and the reasoning
      :width: 90%

#. Try ``APP-2003`` and ``APP-2004`` to see other decisions.

.. note::

   On Windows, the app needs the ``C:\tmp`` folder from
   :doc:`/getting-started-on-your-computer/install-setup`. Without it, the run stops
   with *No such file or directory* after the LLM step.

Apps whose workflows run on the PySpark engine, such as **QA-Agentic-Apps**,
open on your computer but do not finish when you run them. To run every sample,
install Sparkflows with
:doc:`Docker </installation/installation/docker-windows-install>`.

To learn more about using apps, see
:doc:`/user-guide/web-app/running-analytics-app`.

Next: your first app
--------------------

:doc:`/getting-started-on-your-computer/build-first-app`: build an app that runs your
agent workflow.
