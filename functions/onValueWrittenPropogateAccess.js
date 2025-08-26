/**
 * Firebase function to update indent data with lat/lng based on customer ID.
 * Triggered whenever data is uploaded at /erp/access/tenants/{tenants}/admins.
 *
 * @param {object} change - The event object containing the details of the change.
 * @param {object} context - The context object containing parameters such as tenants.
 * @return {Promise} A promise that resolves when updates are complete.
 */

exports.handler = async (change) => {
  // console.log("****** Function Triggered ********");

  const tenants = change.params.tenants;

  // console.log("tenants: " + tenants);
  // Data before and after the update
  const beforeAdmins =
    change.data.before && change.data.before.val()
      ? change.data.before.val()
      : {};
  const afterAdmins =
    change.data.after && change.data.after.val() ? change.data.after.val() : {};
  // console.log("before: " + JSON.stringify(beforeAdmins));
  // console.log("after: " + JSON.stringify(afterAdmins));

  const updates = {};
  const addedKeys = [];
  const deletedKeys = [];
  const updatedKeys = [];

  // Detect added and updated keys
  for (const adminId in afterAdmins) {
    if (!Object.prototype.hasOwnProperty.call(beforeAdmins, adminId)) {
      // New admin added
      // console.log("adminId: " + adminId);
      // console.log("afterAdmins: " + JSON.stringify(afterAdmins[adminId]));

      addedKeys.push(adminId);

      // Fetch existing data, merge with new updates, and apply
      const existingData =
        (await db.ref(`/erp/access/admins/${adminId}`).get()).val() || {};
      updates[`/erp/access/admins/${adminId}`] = Object.assign(
        {},
        existingData,
        {
          accounts: Object.assign({}, existingData.accounts, {
            [tenants]: afterAdmins[adminId],
          }),
          lastLogin: tenants,
        }
      );
    } else if (afterAdmins[adminId] !== beforeAdmins[adminId]) {
      // Admin updated
      // console.log("adminId (updated): " + adminId);
      // console.log(
      //   "afterAdmins (updated): " + JSON.stringify(afterAdmins[adminId])
      // );
      updatedKeys.push(adminId);

      // Fetch existing data, merge with new updates, and apply
      const existingData =
        (await db.ref(`/erp/access/admins/${adminId}`).get()).val() || {};
      updates[`/erp/access/admins/${adminId}`] = Object.assign(
        {},
        existingData,
        {
          accounts: Object.assign({}, existingData.accounts, {
            [tenants]: afterAdmins[adminId],
          }),
          lastLogin: tenants,
        }
      );
    }
  }

  // Detect deleted keys
  for (const adminId in beforeAdmins) {
    if (!Object.prototype.hasOwnProperty.call(afterAdmins, adminId)) {
      // Admin deleted
      deletedKeys.push(adminId);
      updates[`/erp/access/admins/${adminId}/accounts/${tenants}`] = null;
    }
  }

  // console.log("Added Keys:", addedKeys);
  // console.log("Updated Keys:", updatedKeys);
  // console.log("Deleted Keys:", deletedKeys);

  try {
    if (Object.keys(updates).length > 0) {
      await db.ref().update(updates);
      // console.log("Admin accounts updated successfully.");
    } else {
      // console.log("No updates required.");
    }
  } catch (error) {
    // console.error("Error updating admin accounts:", error);
  }

  return null;
};
