/**
 * Firebase function to update indent data with lat/lng based on customer ID.
 * Triggered whenever data is uploaded at /erp/access/tenants/{tenants}/admins.
 *
 * @param {object} change - The event object containing the details of the change.
 * @param {object} context - The context object containing parameters such as tenants.
 * @return {Promise} A promise that resolves when updates are complete.
 */

exports.handler = async (change) => {
  console.log(JSON.stringify(change));
  const { appType, tenants, hardwareID, timestamp } = change.params; // Extract path parameters

  const newData = change.data.after ? change.data.after.val() : {}; // Get the new data
  console.log(JSON.stringify(newData));
  if (!newData || !newData.rfid_no) {
    console.error("Invalid or missing RFID data");
    return null; // Exit early if no valid data
  }
  newData["hardware"] = hardwareID;
  newData["timestamp"] = timestamp;
  const rfidNoKey = `${newData.rfid_no}`; // Generate the key prefixed with 1
  const loggedTagsPath = `/erp/data/${appType}/${tenants}/logged-tags/${rfidNoKey}`;

  // Update the logged-tags data
  try {
    await db.ref(loggedTagsPath).update(newData); // Write data to the new location
    console.log(`Updated logged-tags at ${loggedTagsPath}`);
  } catch (error) {
    console.error(`Error updating logged-tags: ${error}`);
  }

  return null; // Return null to indicate completion
};
