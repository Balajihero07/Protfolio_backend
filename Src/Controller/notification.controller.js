const webPush = require("web-push");

webPush.setVapidDetails(
  "mailto:balajisekar122004gmail.com",
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

const subscriptions = [];  // store admin browser subscriptions here

exports.subscribe = (req, res) => {
  const sub = req.body;
  subscriptions.push(sub);
  res.status(201).json({ message: "Admin subscribed" });
};

exports.sendAdminNotification = (payload) => {
  subscriptions.forEach((sub) => {
    webPush.sendNotification(sub, JSON.stringify(payload))
      .catch((err) => console.error("Push error:", err));
  });
};
