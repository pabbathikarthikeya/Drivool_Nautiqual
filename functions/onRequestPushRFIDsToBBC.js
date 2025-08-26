const admin = require("firebase-admin");
exports.handler = async (req, res, db) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "POST")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");
  try {
    // Verify that the request method is POST
    if (req.method !== "POST") {
      return res.status(405).send("Method Not Allowed. Use POST.");
    }

    // Parse the request body to get the node path and data to update
    const updates = req.body;
    const authUid = req.query.uid;
    const appType = req.query.appType;
    const tenant = req.query.tenant;
    const action = req.query.action;
    console.log(JSON.parse(updates));
    console.log(authUid + appType + tenant + action);
    if (!authUid || !appType || !tenant || !action || !updates) {
      return res
        .status(400)
        .send("Bad Request. Provide a valid nodePath and updates object.");
    }

    const userRecord = await admin.app("thisApp").auth().getUser(authUid);
    if (!userRecord) {
      return res.status(404).json({ error: "User not found" });
    }

    const nodeRef = `/hardware/${appType}/${tenant}/RFIDs`;
    console.log(nodeRef);
    await db.ref(nodeRef).update(JSON.parse(updates));
    // Reference the node in the database

    // Send a success response
    return res.status(200).send({
      message: "Node updated successfully",
      updatedData: updates,
    });
  } catch (error) {
    console.error("Error updating node:", error);
    return res.status(500).send({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
