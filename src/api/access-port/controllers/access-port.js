'use strict';

/**
 * access-port controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::access-port.access-port');
