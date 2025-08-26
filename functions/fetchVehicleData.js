const admin = require("firebase-admin");

exports.handler = async (req, res) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "GET")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");

  try {
    // Validate query parameters
    const { uid: authUid, action, tenant, node } = req.query;
    if (!authUid || !action || !tenant || !node) {
      return res
        .status(400)
        .json({ error: "Invalid request: Missing required parameters" });
    }

    // Verify user existence in Firebase Authentication
    const userRecord = await admin.app("thisApp").auth().getUser(authUid);
    if (!userRecord) {
      return res.status(404).json({ error: "User not found" });
    }

    // Define base data path
    const dataPath = `/erp/access/tenants/${tenant}/meta/`;

    // Fetch tenant metadata from the database
    const snapshot = await db.ref(dataPath).get();
    if (!snapshot.exists()) {
      return res.status(404).json({ error: "Tenant metadata not found" });
    }

    const { gapn, fbid } = snapshot.val();

    // Handle fbid-specific logic
    if (fbid === "dvtrack11") {
      const specificDataPath = `/${gapn}/Data/${node}`;
      const specificSnapshot = await db11.ref(specificDataPath).get();
      const data = specificSnapshot.val();

      if (!specificSnapshot.exists()) {
        return res.status(404).json({ error: "Node-specific data not found" });
      }
      const busDataPath = `/${gapn}/Data/Vehicles/buses`;
      const buses = await db11.ref(busDataPath).get();
      data["buses"] = buses.val();
      return res.status(200).json(data);
    }
    // Add additional logic here for other fbid cases if needed
    return res
      .status(200)
      .json({ message: "No specific handling implemented for the given fbid" });
  } catch (error) {
    console.error("Error fetching data:", error);
    return res
      .status(500)
      .json({ error: "Internal server error", details: error.message });
  }
};
