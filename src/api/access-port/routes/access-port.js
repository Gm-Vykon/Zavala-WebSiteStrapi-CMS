'use strict';

/**
 * access-port router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::access-port.access-port');
