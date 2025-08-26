const admin = require("firebase-admin");

exports.handler = async (req, res) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "GET")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");
  try {
    // Get the authUid and datanode from query parameters
    const authUid = req.query.uid;
    const appType = req.query.appType;
    const tenant = req.query.tenant;
    const page = req.query.page;

    const id = req.query.id; // Optional parameter

    // console.log(authUid + appType + tenant + page);
    if (!authUid || !appType || !tenant || !page) {
      return res.status(400).json({ error: "Wrong request" });
    }

    // Verify user existence in Firebase Authentication

    const userRecord = await admin.app("thisApp").auth().getUser(authUid);
    if (!userRecord) {
      return res.status(404).json({ error: "User not found" });
    }
    // console.log(userRecord);
    // Build the node path using userKey and datanode
    let dataPath = `erp/data/${appType}/${tenant}/${page}`;
    if (page === "billing") {
      dataPath = `erp/invoice/${tenant}/`;
    }

    // Adjust path if querying a specific ID
    const finalPath = id ? `${dataPath}/${id}` : dataPath;
    console.log(finalPath);
    // Fetch data from the database
    const snapshot = await admin.app("thisApp").database().ref(finalPath).get();
    if (!snapshot.exists()) {
      return res
        .status(404)
        .json({ error: "Data not found for the provided node and user" });
    }
    const data = snapshot.val();

    if (page === "logged-tags") {
      const validatedTagDataPath = `hardware/${appType}/${tenant}/RFIDs`; // Example path for logged tags

      const validatedTagSnapshot = await admin
        .app("thisApp")
        .database()
        .ref(validatedTagDataPath)
        .get();

      if (validatedTagSnapshot.exists()) {
        const validatedTagData = validatedTagSnapshot.val();
        // console.log(validatedTagData);
        // Merge data from both sources based on matching keys (rfid_no in data and key in loggedTagData)
        const mergedData = Object.keys(data).map((rfid_no) => {
          const item = data[rfid_no]; // Data item to be merged
          let validation = validatedTagData[rfid_no]; // Validation value from loggedTagData
          // console.log(rfid_no);
          // If there is a match, add the validation value, otherwise keep the item as is
          if (validation !== undefined) {
            // console.log("matched" + rfid_no);
            return Object.assign({}, item, { validation }); // Add validation to the item
          } else {
            validation = 2;
            return Object.assign({}, item, { validation }); // Add validation to the item
          }
        });

        // Respond with the merged data
        console.log(`Merged data successfully`);
        return res.status(200).json(mergedData);
      } else {
        // If no data exists for logged tags, send the original data
        console.log("No logged-tag data found, sending original data.");
        return res.status(200).json(data);
      }
    } else {
      return res.status(200).json(data);
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    return res
      .status(500)
      .json({ error: "Internal server error", details: error.message });
  }
};
