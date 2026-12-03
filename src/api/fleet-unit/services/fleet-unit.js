'use strict';

/**
 * fleet-unit service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::fleet-unit.fleet-unit');
