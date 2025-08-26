exports.handler = async (req, res, db) => {
  res
    .set("Access-Control-Allow-Origin", "*")
    .set("Access-Control-Allow-Methods", "GET", "POST")
    .set("Access-Control-Allow-Headers", "Content-Type, User-Agent");

  // const server = http.createServer((req, res) => {

  const { campaignId, eventType, email, redirect } = req.query;

  if (!campaignId || !eventType || !email) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    return res.end("Missing required parameters");
  }

  // Database Reference (logs events under the campaign ID)
  db.ref(`erp/data/admin/administration/email-tracking/${campaignId}`).push({
    email,
    eventType,
    timestamp: Date.now(),
  });

  // Handle Click Tracking (Redirect)
  if (eventType === "click" && redirect) {
    res.writeHead(302, { Location: redirect });
    return res.end();
  }

  // Respond Success
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Event Logged Successfully");
};
