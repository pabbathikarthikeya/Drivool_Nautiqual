const admin = require("firebase-admin");
exports.handler = async (req, res) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "GET")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");

  if (req.method !== "GET") {
    return res.status(405).send("Only POST requests are allowed!");
  }

  try {
    const authUid = req.query.uid;
    const switchAccountTo = req.query.change;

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
    console.log(userRecord);
    const sanitizedEmail = userRecord.email.includes("gmail.com")
      ? userRecord.email.replace("gmail.com", "").replace(/[^a-zA-Z0-9]/g, "")
      : userRecord.email.replace(/[^a-zA-Z0-9]/g, "");

    // // Reference to Firebase Realtime Database
    // const dbRef = await db.ref(`/admins/${sanitizedEmail}`).get();

    // if (!dbRef.exists()) {
    //   return res.status(404).json({
    //     error: "data not found for the provided type and access level",
    //   });
    // }

    // const accountData = dbRef.val();
    // if (accountData) {
    await db.ref(`erp/access/admins/${sanitizedEmail}`).update({
      lastLogin: switchAccountTo,
    });
    // }

    // Write data to Firebase
    // await dbRef.update(data);

    res.status(200).send("Data imported successfully!");
  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).send("Error importing data.");
  }
};
