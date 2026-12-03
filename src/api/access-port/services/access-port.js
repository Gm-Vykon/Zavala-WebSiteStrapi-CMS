'use strict';

/**
 * access-port service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::access-port.access-port');
