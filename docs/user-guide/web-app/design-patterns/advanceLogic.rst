Advanced Parameters Design
==========================

The fields of an app can react to what people choose. A field can stay hidden
until it is needed, or fill itself in. You set this up in the settings of the
field, on two tabs:

.. list-table::
   :header-rows: 1
   :widths: 20 35 45

   * - Tab
     - What it does
     - In the example on this page
   * - **Conditional**
     - Shows or hides the field.
     - **State** shows only when the country is the USA.
   * - **Logic**
     - Changes the field, for example its value.
     - **Delivery Time** becomes ``2 days`` for Texas.

The example is an order form. This is what people see when they choose the USA
and type Texas:

.. figure:: ../../../_assets/web-app/adv-parameters/logic-in-app.png
   :alt: The app with the country USA, the state Texas and the delivery time 2 days, which the app filled in
   :width: 100%

Before you start
----------------

* **Your app has a Parameters stage.** If not, :doc:`add one
  </user-guide/web-app/adding-stages/add-stages>`.

Step 1: Add the fields
----------------------

#. On the stage, click **Edit**, the third icon. The page builder opens.

#. Drag these fields onto the page, one below the other:

   .. list-table::
      :header-rows: 1
      :widths: 25 25 50

      * - Label
        - Field
        - What to set
      * - ``Country``
        - **Select**
        - On the **Data** tab, add ``USA``, ``India`` and ``Germany``.
      * - ``State``
        - **Text Field**
        - Only the label
      * - ``Delivery Time``
        - **Text Field**
        - Only the label

   When you add a country, the **Value** next to it fills itself in: ``usa`` for
   USA. The rules on this page use this value, not the label.

   .. figure:: ../../../_assets/web-app/adv-parameters/country-values.png
      :alt: Data tab of the Country field with the labels USA, India and Germany and their values
      :width: 100%

#. To open the settings of a field again, point at the field and click the first
   icon, the gear.

   .. figure:: ../../../_assets/web-app/adv-parameters/save-text-fields.png
      :alt: The fields Country, State and Delivery Time in the page builder, with the row of icons at the State field
      :width: 100%

Step 2: Show a field only when it is needed
-------------------------------------------

**State** is only needed for the USA.

#. Open the settings of **State** and go to the **Conditional** tab.

#. Under **Simple**, fill in the three boxes:

   * **This component should Display**: **True**
   * **When the form component**: **Country (country)**
   * **Has the value**: ``usa``

   .. figure:: ../../../_assets/web-app/adv-parameters/add-simple-condition.png
      :alt: The Conditional tab of the State field, which says to display it when Country has the value usa
      :width: 100%

#. Click **Save**.

Step 3: Show a field for more than one value
--------------------------------------------

**Delivery Time** should show for the USA and for India. The simple rule takes
only one value, so this needs a line of JavaScript.

#. Open the settings of **Delivery Time** and go to the **Conditional** tab.

#. Open **Advanced Conditions**. In the box under **JavaScript**, type:

   .. code-block:: javascript

      show = data.country == 'usa' || data.country == 'india';

   .. figure:: ../../../_assets/web-app/adv-parameters/add-java-condition.png
      :alt: The JavaScript box under Advanced Conditions with the rule for the USA and India
      :width: 100%

#. Click **Save**.

``data.country`` is what people chose in **Country**. The word after the dot is
the **Property Name** of the field. You find it on the **API** tab. Between the
parts you can use:

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Sign
     - Meaning
   * - ``==``
     - is
   * - ``!=``
     - is not
   * - ``&&``
     - and
   * - ``||``
     - or

If you fill in both **Simple** and **JavaScript**, only the JavaScript counts.

Step 4: Let a field fill itself in
----------------------------------

A delivery to India takes 5 days. The field can say so by itself.

#. Open the settings of **Delivery Time** again and go to the **Logic** tab.

#. Click **Add Logic**. In **Logic Name**, type ``Delivery to India``.

#. Under **Trigger**, set **Type** to **Simple**. Choose **Country (country)** and
   type ``india`` in **Has the value**.

#. Click **Add Action** and fill in:

   * **Action Name**: ``Set 5 days``
   * **Type**: **Value**
   * **Value (Javascript)**: ``value = '5 days';``

#. Click **Save Action**. The action is now in the list.

   .. figure:: ../../../_assets/web-app/adv-parameters/add-simple-logic.png
      :alt: The Logic tab with the rule Delivery to India, which starts when Country has the value india and has the action Set 5 days
      :width: 100%

#. Click **Save Logic**, then **Save**.

Step 5: Use two fields in one rule
----------------------------------

A delivery to Texas takes only 2 days. This rule has to look at the country and
at the state.

#. On the **Logic** tab of **Delivery Time**, click **Add Logic** again. Name it
   ``Delivery to Texas``.

#. Under **Trigger**, set **Type** to **Javascript** and type:

   .. code-block:: javascript

      result = data.country == 'usa' && data.state == 'Texas';

   .. figure:: ../../../_assets/web-app/adv-parameters/add-java-logic.png
      :alt: The rule Delivery to Texas with the trigger type Javascript and the action Set 2 days
      :width: 100%

#. Add an action of the type **Value** with this line:

   .. code-block:: javascript

      value = '2 days';

   .. figure:: ../../../_assets/web-app/adv-parameters/java-logic-action.png
      :alt: The action Set 2 days with the type Value and its line of JavaScript
      :width: 100%

#. Click **Save Action**, **Save Logic** and **Save**.

#. Click **Done** at the top right. This saves the page and takes you back to the app.

Step 6: Try it out
------------------

Click **Run** and choose a country:

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - What you choose
     - What happens
   * - USA
     - **State** and **Delivery Time** appear.
   * - USA, and ``Texas`` as the state
     - **Delivery Time** becomes ``2 days``.
   * - India
     - **State** disappears. **Delivery Time** becomes ``5 days``.
   * - Germany
     - Both fields disappear.

Good to know
------------

* Capital letters count. ``texas`` is not the same as ``Texas``.
* As long as a rule fits, people can't change the value. The app puts it back.
* The value stays when the rule no longer fits. If people choose India and then
  the USA, the field still says ``5 days``. So add a rule for every case, for
  example one for all other states.
* A field that is hidden loses its value.
* If there is no box to type the JavaScript in, save your work and press **F5** to
  load the page again. If this doesn't help, your network may block the address
  ``cdn.form.io``. The box is loaded from there. Ask your administrator to allow
  it.
