/** @format */
const { google } = require("googleapis");
const stream = require("stream");
const { onRequest } = require("firebase-functions/v2/https");

const privatekey = {
  type: "service_account",
  project_id: "nautiqal-462114",
  private_key_id: "9e5dd2068a892fcdf917e0f4d4c33adecc1a9bb2",
  private_key:
    "-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQDFFEH//1u1KnIN\nD894HLwdjZYlQYAZdanVmWQHLe7dg7kO6hRcDiNjzxE9plC38USMRYexbSj6/eNR\nstrZPsiGWKUEP0YEh/6B5oRNOXAOm7dKs0lzyYs+edF2JaFkDFvGTTttwRenTp1P\nH7P6GIo20ELwAEfetTxKKNWIemF1AOoVNo69H6S1vTt1of/DByMvlnEo5lAzwyfV\nzO4AX1IKD0UlTpUnMNkOmXegNwoghyk5iFGAe7F+rNtKhBrw/TD9YcxLKtfZo6LA\nvYYVsv5AbQQ27k7RkocHesiODDHyT4fQeKTEp1ATIsPj8lxouByTFCLzyBNssNb1\nq+HAvtXtAgMBAAECggEACRLD8B6IURitbAsGjPvbsEugtkHj/SgU49veRlNXzDSA\njF58BfnzqKhznYA+9p0BwCiCVQmWyalvMgd3OmnAzyidHkswdMxzC/V6MVj73vxN\nzb9f2hgVFFEE8vjMC6BjCEftfMHXTjFZHjeyMEk5cckYT9bfeDIlXq+vFwu1WW7W\n6P6YKRtZFXh1R/TB8srvaYcsWN227jPnhVSDAIAutEzYnNI7a8YdXRjmmwxB8Ski\nMFBzPNXxC/IXZiC10RGE3z6w3ICN9ca+eslgK5nFgkOt1DcRgHaEkgCtD2WqnAV9\n6THS3jS4jeUrbIb9avxLwNpXChhmga0IS6Z/HSbmuQKBgQDjX8uogPlNhLfgXWJ3\nUrKZ0qny7ThoXIIaoNC5srpyYKzsY4ODwt2tIl8bTaWeiH2MSLErdqC9cA6kUFXg\nQEv/PNu3O0oqg2oR4vMEJhzFNpUSRuAWoeEoLc6nSYzR4ZFrCa+PTXAskfmt7luo\nJL9rfySXVQ8wZytOHWaONIHgeQKBgQDd5A+dGjCMXNGfBVMIyNV7+1KzNz2sHdwL\nmKIns+NuCKlOXtWMCRd+CQK0vGHHyRJi2Ob3xgGRaZ/RnFp7G1B/LB+qLsosz242\nRR+3n7Ww8XoZGlaouy1ZHxj1zJzmorXuORLaB2cYwwC29UcfrpU2GlrXdMVvbzF/\nXni4ZS/MFQKBgGMe7c+legkbJHXBAB34hTedqMzoMUD9oxIsrRFnIvSdxITA1SJp\nnu3NIBzs+phj9CdlwSarbmNnKFrlUqqSHQ9F3prAVBK4e1MU1tAmNUCcDNyM3T/A\njkFPxtkSrTsJ1LUO4ePc5Fvpvyjd0kM40eHw6Wi3ggmd0DkbhAvWRBAxAoGAZPWO\nsSGoc0UMT7mBdV7D2/yXPVnmIrkXVONm7H+p/HfOaQ03RtcgLEV3SLrqFpgDWJxu\nQtCCCCKyCBKHDLp53tM5uRo+/TKIaAL9knQFnHPS5TcZtP4tfP5sQfKOdVYVR0YK\nsM9rdlXLrnNdoCm0VICbUqsb5j8Gm3hlnyjTHZ0CgYBblUp0FmdvOOBB35g3iPF/\n6FX520S8RtObfIsanezIL0a3SkUnZbh7jsRaz4cmyaXq0a7NyC5VW/6cCRbCMfrJ\ncYaILmTLnOUGWEtOEOq9KpPg9Z/ie7yS/4+jTeWsbAuFZAN3ImLsuahM7iEkxed0\nF2sZnC3s53HIht67Zgm82Q==\n-----END PRIVATE KEY-----\n",
  client_email: "nautiqal01@nautiqal-462114.iam.gserviceaccount.com",
  client_id: "107144251584987959784",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url:
    "https://www.googleapis.com/robot/v1/metadata/x509/nautiqal01%40nautiqal-462114.iam.gserviceaccount.com",
  universe_domain: "googleapis.com",
};

exports.handler = onRequest(async (req, res) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "POST,GET,OPTIONS")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent")
    .status(200);
  try {
    // const RcvdData = req.body;
    // const filesData = RcvdData.data;
    const jwtClient = new google.auth.JWT(
      privatekey.client_email,
      null,
      privatekey.private_key,
      ["https://www.googleapis.com/auth/drive"],
      null
    );

    await jwtClient.authorize();

    const drive = google.drive({ version: "v3", auth: jwtClient });

    const { operation, folderName, parentFolderId, filesData } = req.body;
    let folder;
    let uploadResults;
    if (!operation) {
      return res.status(400).send({ error: "Operation parameter is required" });
    }

    switch (operation) {
      case "createFolder":
        if (!folderName) {
          return res.status(400).send({ error: "folderName is required" });
        }
        folder = await createFolder(drive, folderName, parentFolderId);
        return res.status(200).send({ folder });

      case "uploadFiles":
        if (!filesData || !Array.isArray(filesData)) {
          return res.status(400).send({ error: "filesData array is required" });
        }
        uploadResults = await Promise.all(
          filesData.map((fileData) => uploadToGoogleDrive(drive, fileData))
        );
        return res.status(200).send({ files: uploadResults });

      default:
        return res.status(400).send({ error: "Invalid operation specified" });
    }
  } catch (error) {
    console.error("Function error:", error);
    res.status(500).send("Internal server error");
  }
});

// Folder creation function
const createFolder = async (drive, folderName, parentFolderId = null) => {
  const folderMetadata = Object.assign(
    {
      name: folderName,
      mimeType: "application/vnd.google-apps.folder",
    },
    parentFolderId ? { parents: [parentFolderId] } : {}
  );

  try {
    const folder = await drive.files.create({
      resource: folderMetadata,
      fields: "id,name,webViewLink,parents",
    });

    console.log("Created folder:", folder.data);
    return {
      id: folder.data.id,
      name: folder.data.name,
      url: `https://drive.google.com/drive/folders/${folder.data.id}`,
      parents: folder.data.parents,
    };
  } catch (error) {
    console.error("Folder creation error:", error);
    throw new Error(`Failed to create folder: ${error.message}`);
  }
};

const uploadToGoogleDrive = async (drive, fileData) => {
  const uploadPDF = fileData["url"].split(/,(.+)/)[1];
  const buf = Buffer.from(uploadPDF, "base64");
  const bs = new stream.PassThrough();
  bs.end(buf);
  console.log(fileData["n"]);
  const fileMetadata = {
    name: fileData["n"],
    description: fileData["Descr"],
    mimeType: "application/pdf",
    parents: [fileData["FolderRef"]],
  };

  const media = {
    body: bs,
  };

  try {
    const fileResponse = await drive.files.create({
      resource: fileMetadata,
      media: media,
      fields: "id",
    });

    await fileMeta(drive, fileResponse.data.id);
    // console.log(fileResponse.data.id);

    return {
      id: fileResponse.data.id,
      status: "uploaded",
      name: fileData["n"],
    };
  } catch (error) {
    console.error("File upload error:", error);
    return { error: error.message, name: fileData["n"] };
  }
};

const fileMeta = async (drive, id) => {
  try {
    const res = await drive.files.get({
      fileId: id,
      fields: "id,name,webViewLink,createdTime,modifiedTime",
    });
    console.log("Retrieved file metadata:", res.data);
    const fileName = res.data.name;
    const fileId = fileName.replace(/\.pdf$/i, "");
    const joMeta = {
      url: res.data.id,
      id: fileId,
      webViewLink: res.data.webViewLink || null, // Public link if available
      time: Date.now(),
      createdTime: res.data.createdTime,
      modifiedTime: res.data.modifiedTime,
      show: "T",
    };
    console.log("Prepared database metadata:", joMeta);
    // console.log("check00" + JSON.stringify(joMeta));
    if (db) {
      await db
        .ref(`route/${res.data.name.replace(/\.pdf$/i, "")}`)
        .update(joMeta);
    } else {
      console.error("Database reference is not initialized.");
    }
    return joMeta;
  } catch (error) {
    console.error("Post-upload processing failed:", {
      fileId: id,
      error: error.message,
      stack: error.stack,
      // response: error.response?.data,
    });
    throw error; // Re-throw to handle in calling function
  }
};
