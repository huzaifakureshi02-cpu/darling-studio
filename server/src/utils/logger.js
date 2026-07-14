'use strict';

const pino = require('pino');
const env = require('../config/env');

const logger = pino({
  level: process.env.LOG_LEVEL || (env.isProduction ? 'info' : 'debug'),
});

module.exports = logger;
