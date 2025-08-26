/**
 * Firebase function to update indent data with lat/lng based on customer ID.
 * Triggered whenever data is uploaded at `/erp/access/tenants/{tenants}/admins`.
 *
 * @param {object} change - The event object containing details of the data change.
 * @param {object} change.data - The data snapshot of the change, including `before` and `after` states.
 * @param {object} change.params - Parameters extracted from the database path.
 * @param {object} context - The context object containing metadata for the function.
 * @return {Promise<null>} A promise that resolves when updates are complete.
 */
exports.handler = async (change) => {
  console.log(JSON.stringify(change));
  const { PATH, ID } = change.params; // Extract path parameters
  const originalJSON = change.data.after ? change.data.after.val() : {}; // Get the new data
  console.log(JSON.stringify(originalJSON));
  console.log("***" + PATH + ID);
  const allowedPaths = [
    "details-offerings",
    "details-customer",
    "details-invoice",
  ];

  if (!allowedPaths.includes(PATH)) {
    console.log(`Path "${PATH}" is not allowed. Skipping execution.`);
    return null;
  }

  if (!originalJSON) {
    console.error("Invalid or missing RFID data");
    return null; // Exit early if no valid data
  }

  const pathConfig = {
    "details-offerings": {
      modPath: "manage-offerings",
      keysToExtract: ["title", "unitPrice", "availability", "makeModal", "id"],
    },
    "details-customer": {
      modPath: "manage-customers",
      keysToExtract: [
        "customerName",
        "customerType",
        "financingOption",
        "id",
        "city",
      ],
    },
    "details-invoice": {
      modPath: "manage-invoices",
      keysToExtract: ["customerName", "total", "creationDate", "id", "custId"],
    },
  };

  const { modPath, keysToExtract } = pathConfig[PATH] || {};

  const path = `/erp/data/admin/administration/${modPath}/${ID}`;

  /**
   * Extracts specified keys from a JSON object, flattening nested levels into a single-level structure.
   *
   * @param {Object} originalJSON - The original JSON object containing data.
   * @param {string[]} keysToExtract - An array of keys to extract from the original JSON.
   * @return {Object} A flattened JSON object containing only the specified keys.
   */
  function extractKeys(originalJSON, keysToExtract) {
    const extractedJSON = {};

    keysToExtract.forEach((key) => {
      if (key in originalJSON) {
        // Directly extract top-level keys
        extractedJSON[key] = originalJSON[key];
      } else {
        // Check if it's in a nested object
        for (const nestedKey in originalJSON) {
          if (
            typeof originalJSON[nestedKey] === "object" &&
            key in originalJSON[nestedKey]
          ) {
            extractedJSON[key] = originalJSON[nestedKey][key];
          }
        }
      }
    });
    return extractedJSON;
  }
  console.log(JSON.stringify(originalJSON) + JSON.stringify(keysToExtract));
  const newJSON = extractKeys(originalJSON, keysToExtract);

  if (!newJSON["id"]) {
    newJSON["id"] = ID;
  }
  try {
    // Update the database with the new JSON data
    await db.ref(path).update(newJSON);
  } catch (error) {
    console.error(`Error updating logged-tags: ${error}`);
  }

  return null; // Return null to indicate completion
};
