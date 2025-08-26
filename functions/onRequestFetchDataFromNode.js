const admin = require("firebase-admin");

exports.handler = async (req, res) => {
  // Set CORS headers
  res.set({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST",
    "Access-Control-Allow-Headers": "Content-Type, User-Agent",
  });

  try {
    // Required parameters
    const { uid: authUid, appType, tenant, page, id, action } = req.query;

    if (!authUid || !appType || !tenant || !page) {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    // Verify user exists
    await admin.app("thisApp").auth().getUser(authUid);

    // Parse request body if present
    const joData =
      req.body && Object.keys(req.body).length > 0 ? JSON.parse(req.body) : {};

    // Determine data path
    let dataPath = `erp/data/${appType}/${tenant}/${page}`;
    if (page === "billing") dataPath = `erp/invoice/${tenant}/`;
    if (page === "create-tenant") dataPath = `erp/access/tenants/`;

    const db = admin.app("thisApp").database();
    const finalPath = id ? `${dataPath}/${id}` : dataPath;

    // Handle different actions
    if (!action) {
      // GET operation
      const snapshot = await db.ref(finalPath).get();
      if (!snapshot.exists()) {
        return res.status(404).json({ error: "Data not found" });
      }
      console.log(snapshot.val());
      return res.status(200).json(snapshot.val());
    } else if (action === "edit") {
      // EDIT operation
      await db.ref(finalPath).update(joData);
      return res.status(200).json({ success: true });
    } else if (action === "create") {
      // CREATE operation
      if (page === "create-tenant") {
        await db.ref(`${dataPath}/${tenant}`).update(joData);
        return res.status(200).json({ success: true, tenant });
      }

      const counterSnapshot = await db.ref(`${dataPath}/COUNTER`).get();
      if (!counterSnapshot.exists()) {
        return res.status(404).json({ error: "Counter not found" });
      }

      const counter = counterSnapshot.val();
      const newId = generateNewId(page, counter);

      const updateData = Object.assign({}, joData, {
        id: newId,
        creationDate: Date.now(),
      });
      await db.ref(`${dataPath}/${newId}`).update(updateData);

      await db.ref(`${dataPath}/COUNTER`).set(counter + 1);
      return res.status(200).json({ success: true, id: newId });
    }

    return res.status(400).json({ error: "Invalid action" });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
};

// ID generation configuration
const idConfig = {
  "details-customer": { prefix: "CUS", padding: 6 },
  "details-offerings": { prefix: "ITM", padding: 4 },
  "details-invoice": { prefix: "INV", padding: 6 },
  "details-order": { prefix: "ORD", padding: 6 },
  "details-quote": { prefix: "QT", padding: 6 },
  "details-prospect": { prefix: "PS", padding: 6 },
  "details-contract": { prefix: "CT", padding: 6 },
};

/**
 * Generates a new ID based on the current page context and a counter.
 * @param {string} page - The current page context used for generating the ID.
 * @param {number} counter - The current counter value used for generating the ID.
 * @return {string|null} The generated ID with the appropriate prefix and padding, or null if the page is not recognized.
 */
function generateNewId(page, counter) {
  const config = idConfig[page];
  return config.prefix + counter.toString().padStart(config.padding, "0");
}
