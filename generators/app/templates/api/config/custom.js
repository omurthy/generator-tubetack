/**
 * Custom configuration
 * (sails.config.custom)
 */

module.exports.custom = {

  // Firebase Web API Key (Firebase Console → Project Settings → General)
  firebaseApiKey: process.env.FIREBASE_API_KEY || '<%= firebaseApiKey %>',

};
