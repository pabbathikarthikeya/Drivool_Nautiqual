const admin = require("firebase-admin");
exports.handler = async (req, res) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "POST")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");

  if (req.method !== "POST") {
    return res.status(405).send("Only POST requests are allowed!");
  }

  try {
    // Parse JSON body
    const data = JSON.parse(req.body);
    const authUid = req.query.uid;
    const appType = req.query.appType;
    const tenant = req.query.tenant;
    const page = req.query.page;

    if (!authUid) {
      return res
        .status(400)
        .json({ error: "authUid is required in query parameters" });
    }

    // Verify user existence in Firebase Authentication
    const userRecord = await admin.app("thisApp").auth().getUser(authUid);
    if (!userRecord) {
      return res.status(404).json({ error: "User not found" });
    }
    // console.log("test" + data);
    if (!data || typeof data !== "object") {
      return res.status(400).send("Invalid JSON data!");
    }

    // Reference to Firebase Realtime Database
    const dbRef = db.ref(`/erp/data/${appType}/${tenant}/${page}`);

    // Write data to Firebase
    await dbRef.update(data);

    res.status(200).send("Data imported successfully!");
  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).send("Error importing data.");
  }
};
