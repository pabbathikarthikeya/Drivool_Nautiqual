const admin = require("firebase-admin");

exports.handler = async (req, res) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "GET, POST")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");

  try {
    // Get the authUid, appType, tenant, action, and campaignID from query parameters
    const authUid = req.query.uid;
    const appType = req.query.appType;
    const tenant = req.query.tenant;
    const action = req.query.action; // action parameter (either 'read' or 'write')
    const { body, id, title } = req.body;

    console.log();
    if (!authUid || !appType || !tenant || !action) {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    // Verify user existence in Firebase Authentication
    const userRecord = await admin.app("thisApp").auth().getUser(authUid);
    if (!userRecord) {
      return res.status(404).json({ error: "User not found" });
    }

    if (action === "write") {
      // Ensure campaignID is provided for write action
      if (!id) {
        return res
          .status(400)
          .json({ error: "campaignID is required for write" });
      }

      // Get campaign data from external API (assuming it's in the request body)

      if (!body || !id || !title) {
        return res
          .status(400)
          .json({ error: "Missing body, id, or title in the request body" });
      }

      // Build the path for posting data
      const writePath = `erp/campaign/${appType}/${tenant}/${id}`;

      // Prepare the campaign data to be saved
      const campaignData = {
        body: body,
        id: id,
        title: title,
      };

      // Post data to Firebase
      await admin.database().ref(writePath).set(campaignData);

      return res
        .status(200)
        .json({ message: "Campaign data written successfully" });
    } else if (action === "read") {
      // Build the path for reading data
      const readPath = `erp/campaign/${appType}/${tenant}`;

      // Fetch data from the database
      const snapshot = await admin.database().ref(readPath).get();
      if (!snapshot.exists()) {
        return res
          .status(404)
          .json({ error: "No campaigns found for the provided node" });
      }

      const data = snapshot.val();

      // Respond with the fetched data
      return res.status(200).json(data);
    } else {
      return res.status(400).json({
        error: "Invalid action parameter. It should be 'read' or 'write'",
      });
    }
  } catch (error) {
    console.error("Error processing request:", error);
    return res
      .status(500)
      .json({ error: "Internal server error", details: error.message });
  }
};
