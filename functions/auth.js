const admin = require("firebase-admin");

exports.handler = async (req, res) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "POST,GET")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");
  try {
    // Get the authUid from query parameters
    const authUid = req.query.uid;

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

    // Extract and sanitize the domain from the email
    const email = userRecord.email;
    if (!email) {
      return res.status(400).json({ error: "User email not found" });
    }
    const emailDomain = email.includes("gmail.com")
      ? email.replace("gmail.com", "").replace(/[^a-zA-Z0-9]/g, "")
      : email.replace(/[^a-zA-Z0-9]/g, "");

    // Generate the userKey
    const userKey = emailDomain;

    console.log(userKey);

    // Build the node path using userKey
    const adminDataPath = `erp/access/admins/${userKey}`;

    // Fetch data from the admin node
    const adminSnapshot = await db.ref(adminDataPath).get();
    if (!adminSnapshot.exists()) {
      return res
        .status(404)
        .json({ error: "Data not found for the provided admin node and user" });
    }

    const adminData = adminSnapshot.val();
    console.log("Admin Data:", adminData);

    // Extract the lastLogin value
    const lastLogin = adminData.lastLogin;
    if (!lastLogin) {
      return res
        .status(400)
        .json({ error: "lastLogin value not found in admin data" });
    }

    // Build the tenant node path
    const tenantDataPath = `erp/access/tenants/${lastLogin}`;

    // Fetch data from the tenant node
    const tenantSnapshot = await db.ref(tenantDataPath).get();
    if (!tenantSnapshot.exists()) {
      return res.status(404).json({
        error: "Data not found for the provided tenant node and lastLogin",
      });
    }

    const tenantData = tenantSnapshot.val();
    console.log("Tenant Data:", tenantData);

    // Extract 'type' and 'accesslevel' from tenantData
    const type = tenantData.type;

    const accesslevel = (tenantData, userKey) => {
      const specialUsers1 = new Set(["chandra5911", "mail4satya"]);
      const specialUsers2 = new Set([
        "cprakashAmposyscom",
        "ganeshkalmanetechcom",
        "vinodbinnoviteccom",
      ]);

      // Safely get the access level from tenantData without optional chaining
      let accessLevel = 0;
      if (tenantData.admins && userKey in tenantData.admins) {
        accessLevel = tenantData.admins[userKey];
      }

      // Check special user groups
      if (specialUsers1.has(userKey)) {
        accessLevel = 1;
      }
      if (specialUsers2.has(userKey)) {
        accessLevel = 2;
      }

      return accessLevel;
    };
    console.log("***" + accesslevel(tenantData, userKey));
    if (!type || !accesslevel(tenantData, userKey)) {
      return res.status(400).json({
        error: "Type or access level not found in tenant data",
      });
    }

    // Build the menu permission node path
    const menuPermissionPath = `erp/access/menu/${type}/permission/${accesslevel(
      tenantData,
      userKey
    )}`;

    // Fetch data from the menu permission node
    const menuPermissionSnapshot = await db.ref(menuPermissionPath).get();
    if (!menuPermissionSnapshot.exists()) {
      return res.status(404).json({
        error:
          "Menu permission data not found for the provided type and access level",
      });
    }

    const menuPermissionData = menuPermissionSnapshot.val();
    console.log("Menu Permission Data:", menuPermissionData);
    const menuProfile = `erp/access/menu/${type}/profiles/${accesslevel(
      tenantData,
      userKey
    )}`;
    const menuProfileSnapshot = await db.ref(menuProfile).get();
    if (!menuProfileSnapshot.exists()) {
      return res.status(404).json({
        error: "Menu structure data not found for the provided type",
      });
    }
    const menuProfileData = menuProfileSnapshot.val();
    // Build the menu structure node path
    const menuStructurePath = `erp/access/menu/${type}/structure`;

    // Fetch the menu structure
    const menuStructureSnapshot = await db.ref(menuStructurePath).get();
    if (!menuStructureSnapshot.exists()) {
      return res.status(404).json({
        error: "Menu structure data not found for the provided type",
      });
    }

    const menuStructureData = menuStructureSnapshot.val();
    console.log("Menu Structure Data:", menuStructureData);

    // Filter the menu structure based on menuPermission
    const filteredMenuStructure = menuStructureData.items.filter((menuItem) =>
      menuPermissionData.includes(menuItem.link)
    );

    console.log("Filtered Menu Structure:", filteredMenuStructure);

    // Respond with the fetched and filtered data
    return res.status(200).json({
      userKey,
      adminData,
      tenantData,
      menuPermissionData,
      menuProfileData,
      menuStructure: filteredMenuStructure,
    });
  } catch (error) {
    console.error("Error fetching data:", error);
    return res
      .status(500)
      .json({ error: "Internal server error", details: error.message });
  }
};
