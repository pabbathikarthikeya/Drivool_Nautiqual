// const admin = require("firebase-admin");

// exports.handler = async (req, res, db) => {
//   res
//     .set("Access-Control-Allow-Origin", "*")
//     .set("Access-Control-Allow-Methods", "GET", "POST")
//     .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");
//   try {
//     // Get the authUid and datanode from query parameters
//     const authUid = req.query.uid;
//     const appType = req.query.appType;
//     const tenant = req.query.tenant;
//     const page = req.query.page;
//     const id = req.query.id; // Optional parameter
//     const action = req.query.action; // Optional parameter
//     let joData = {};
//     if (req.body && Object.keys(req.body).length > 0) {
//       try {
//         joData = JSON.parse(req.body);
//       } catch (error) {
//         console.error("Failed to parse request body:", error);
//         return res.status(400).json({ error: "Invalid JSON in request body" });
//       }
//     }
//     // console.log(authUid + appType + tenant + page);
//     if (!authUid || !appType || !tenant || !page) {
//       return res.status(400).json({ error: "Wrong request" });
//     }

//     // Verify user existence in Firebase Authentication
//     const userRecord = await admin.app("thisApp").auth().getUser(authUid);
//     if (!userRecord) {
//       return res.status(404).json({ error: "User not found" });
//     }
//     // console.log(userRecord);
//     // Build the node path using userKey and datanode
//     let dataPath = `erp/data/${appType}/${tenant}/${page}`;
//   } catch (error) {
//     console.error("Error fetching data:", error);
//     return res
//       .status(500)
//       .json({ error: "Internal server error", details: error.message });
//   }
// };
