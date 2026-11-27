const functions = require('firebase-functions');
const express = require('express');
const app = express();
// …your middleware, routes, etc.
exports.api = functions.https.onRequest(app);
