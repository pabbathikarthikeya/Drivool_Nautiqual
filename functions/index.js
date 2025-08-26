/** @format */
const { onRequest } = require("firebase-functions/v2/https");
// const gDriveUpload = require("./gDriveUpload");
// const { onValueWritten } = require("firebase-functions/v2/database");
// const { onSchedule } = require("firebase-functions/v2/scheduler");
const admin = require("firebase-admin");
// const { getAuth } = require("firebase-admin/auth");
const { getDatabase } = require("firebase-admin/database");
// Initialize Firebase Admin SDK with service account
const privatekey = {
  type: "service_account",
  project_id: "nautiqal",
  private_key_id: "fc78aaccf4d682ab8e3922694a5fa5dd4a183d12",
  private_key:
    "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDQjXQ6koLK2FkD\npjIyxBXymhHmRK2G5bw7EIlsLChMHB000fl+yKY3hg0y05HusNLV1mNqZYLwJxoz\nm2+hiCkiJaqBaJLqD5bl+RjDr9QwiFueFlLZcnJmaYV7AE/BnPMKwmMUlJ+8RoJv\n9uYTVSiBIe/vEislOYUQBi66fgK/xW7MCGcHqqztmYl4r54J5hOnp3s7s82pyC0J\nD0D7IYE6P4hsTnzgXZlrW8oCfVZpkNRaIxn+E79jz6t8qdlPJAOTQkub+ESn6I5e\ncZhlq63ZtIK9LVOD75dk8SD05309cp3ojhzBLmQK1pItGgxvbfn6xAwKTsjYV7au\nAz09VGxVAgMBAAECggEAMSvo55Z7uA/ijPW2iDmrYxPofH5c2513EAYKILMYnTlT\nuYx4Yug0KIs2uXEgy0Jts3Vk40Uj5jOR/fD8FP3hlOeEmBZr7TvXvElLCXh/cyHz\nWAazagmN54+hpSqho2i59SN38PZJ4z5MqtFv1ccSUcAKrjd+bLxvHyQWCGqFg2lA\njNXXLjMHOQfFoF+t8VKUI23WOzKNuWlEtWdn+q7X09o5Iyn8TkGGctkzACI4lBM3\nmW4JrOCnGNhyTF2KLi3drs/3SehwezYFtkG6dd1/aKRRxE93x/0ieZObg0gwlQ6H\nPPrXPr5mz45ov6/y41ago9ncLxM9gjFOxOJsP2IDUQKBgQDnoipdXk/mMBMtRmDc\n8vuGXr6U5uWV4Tg3RFoBRboHQCfK+YZRgFmdnw3vzh1sWJinl4jgCa/PbwNgOzsZ\n5RvJYOEcMIqDzTAA3qval5o5FMY8BLb5jIweeKtz3Ye8266aKJ4YRCA+xiW2wjcD\nT8NBrvjy3ieK2lUeXJ0Aobf+NwKBgQDmfbmnx81VSRsGgeA+hYMDrPHAm020ot8e\nBCBRXjZ2J6b/sfOVu+a/OKk1K71Gzk4yx62Xi6VHmzV6bRtni5BZAECcqtp2X3vm\nj57DT+QsPBaYOM5sIh4MECfnKXh47CbRZJVbV4TxA+zTfydiIsGmS8B+na7SA9yK\nTHnEf0bD0wKBgGAf9w7KPcQb/UlTpIzstR7dIJ/wdiRN06Nz1RokEoBByoG8LVaT\nOh1kTUdQNPuqhKdABoha3L/rpO4BhpRHdNGMR78IEeOCekJSJeVP9qtriJyNpFVJ\nUziuARDTRSpFzF6jLoCJfQwv9KS0UloodrJCZ4N6V9SSqLIx4uHJOu7fAoGAPN1S\nW0XdqPnHEy7Uom3rLNtMc4oPOPYRaQG57wKr6wOJi9fX9OBLjI9Pz2SfdMUhzTMB\nWhVcLc6EjrGlHPCzy2zPow9S5RNNypJ+YCEGpc+wP74wdEmGGbVidB51W6kwjva6\nogY4atSYgzj+k2GONXWnfUfyVC8E29haB1N8wlUCgYEAgQjtA97Ky2hleybMyLv5\nxpgdoXQlM+KNDmGOn18YyAX0EyTkxR8tv94YjY8s+VyQr0A6iVQXzXLISrWGvBK4\nTrMG64MZNg8KKCgY5gdRY33bjaup2sBAalqSJyAd40YrJX7yIn0iwWxEmriLgJvn\nIPr7LKfNBhtKrjMksynnpG8=\n-----END PRIVATE KEY-----\n",
  client_email: "firebase-adminsdk-fbsvc@nautiqal.iam.gserviceaccount.com",
  client_id: "116755909442390599581",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url:
    "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40nautiqal.iam.gserviceaccount.com",
  universe_domain: "googleapis.com",
};

// Initialize Firebase Admin
const thisApp = admin.initializeApp(
  {
    credential: admin.credential.cert(privatekey),
    databaseURL:
      "https://nautiqal-default-rtdb.asia-southeast1.firebasedatabase.app",
  },
  "thisApp"
);

// Get a reference to the database

global.db = getDatabase(thisApp);
exports.fetch = onRequest(
  {
    timeoutSeconds: 60, // Set timeout as needed
    memory: "1GiB", // Memory allocation
    region: "asia-southeast1", // Specify the deployment region
  },
  (req, res) => {
    const handler = require("./onRequestFetchDataFromNode.js").handler;
    return handler(req, res, db);
  }
);
// exports.csv = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./csvupload.js").handler;
//     return handler(req, res);
//   }
// );
exports.auth = onRequest(
  {
    timeoutSeconds: 60, // Set timeout as needed
    memory: "1GiB", // Memory allocation
    region: "asia-southeast1", // Specify the deployment region
  },
  (req, res) => {
    const handler = require("./auth.js").handler;
    return handler(req, res);
  }
);

exports.gDriveUpload = onRequest(
  {
    timeoutSeconds: 540, // Set timeout as needed
    memory: "1GiB", // Memory allocation
    region: "asia-southeast1", // Specify the deployment region
  },
  (req, res) => {
    const handler = require("./gDriveUpload.js").handler;
    return handler(req, res, db);
  }
);

// exports.grantAccess = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./grantAccess.js").handler;
//     return handler(req, res);
//   }
// );
// exports.campaign = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./manageCampaign.js").handler;
//     return handler(req, res);
//   }
// );

// exports.vehicle = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./fetchVehicleData.js").handler;
//     return handler(req, res);
//   }
// );

// exports.pushRFIDsToBBC = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./onRequestPushRFIDsToBBC.js").handler;
//     return handler(req, res, db);
//   }
// );

// exports.switchtoAccountTo = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./onRequestSwitchtoAccount.js").handler;
//     return handler(req, res, db);
//   }
// );

// exports.rwaLoggedTags = onValueWritten(
//   {
//     ref: "/hardware/{appType}/{tenants}/RFIDScans/{hardwareID}/{timestamp}",
//     instance: "nautiqal-default-rtdb",
//     region: "asia-southeast1",
//   },
//   require("./onValueWrittenRwaLoggedTags.js").handler
// );

// exports.propogateAcess = onValueWritten(
//   {
//     ref: "erp/access/tenants/{tenants}/admins",
//     instance: "nautiqal-default-rtdb",
//     region: "asia-southeast1",
//   },
//   require("./onValueWrittenPropogateAccess.js").handler
// );

// exports.customerMaster = onValueWritten(
//   {
//     ref: "/erp/data/admin/administration/{PATH}/{ID}",
//     instance: "nautiqal-default-rtdb",
//     region: "asia-southeast1",
//   },
//   require("./onValueWrittenManageToDetails.js").handler
// );
// exports.VehicleRegistrationEmail = onValueWritten(
//   {
//     ref: "/erp/data/rwa/{tenant}/vehicle/{plateN}",
//     instance: "nautiqal-default-rtdb",
//     region: "asia-southeast1",
//   },
//   require("./onValeWrittenVehicleRegisterEmailEngine.js").handler
// );
// exports.invoiceMaster = onValueWritten(
//   {
//     ref: "/erp/data/admin/administration/details-invoice/{INV}",
//     instance: "nautiqal-default-rtdb",
//     region: "asia-southeast1",
//   },
//   require("./onValueWrittenInvoiceMaster.js").handler
// );
// exports.itemMaster = onValueWritten(
//   {
//     ref: "/erp/data/admin/administration/details-offerings/{CUSID}",
//     instance: "nautiqal-default-rtdb",
//     region: "asia-southeast1",
//   },
//   require("./onValueWrittenItemMaster.js").handler
// );

// exports.OnMarketingEmailer = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./onRequestEmailMarketing.js").handler;
//     return handler(req, res, db);
//   }
// );

// OnEmailTracking
// exports.OnET = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./onRequestEmailTracking.js").handler;
//     return handler(req, res, db);
//   }
// );
// exports.OnMarketingEmailSent = functions.database
//   .ref("Amposyscom/marketingEmail/send/{sender}/{id}")
//   .onWrite(require("./onRequestEmailEngin.js").handler);
// exports.OnRequestSendEmail = onRequest(
//   {
//     timeoutSeconds: 60, // Set timeout as needed
//     memory: "1GiB", // Memory allocation
//     region: "asia-southeast1", // Specify the deployment region
//   },
//   (req, res) => {
//     const handler = require("./onRequestEmailEngin.js").handler;
//     return handler(req, res, db);
//   }
// );
