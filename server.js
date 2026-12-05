'use strict';

const path = require('path');

// Load .env into process.env first, so the New Relic agent can read
// NEW_RELIC_LICENSE_KEY / NEW_RELIC_APP_NAME when it initializes.
// Resolve .env next to this file so it works from any working directory.
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('newrelic');
console.log(process.env.NEW_RELIC_LICENSE_KEY)
console.log("App Started");