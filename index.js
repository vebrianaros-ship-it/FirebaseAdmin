const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

// Inisialisasi Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// Token device yang kamu dapat dari React Native app
const registrationToken = "";

const message = {
  notification: {
    title: "Halo dari FCM!",
    body: "Ini pesan push notifikasi dari Node.js",
  },
  token: registrationToken,
};

// Kirim pesan
admin
  .messaging()
  .send(message)
  .then((response) => {
    console.log("Pesan terkirim:", response);
  })
  .catch((error) => {
    console.error("Gagal kirim pesan:", error);
  });