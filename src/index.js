'use strict';

const { errors } = require('@strapi/utils');

const homepageUid = 'api::homepage.homepage';
const galleryImageLimit = 5;
const galleryWriteActions = new Set(['create', 'update', 'publish', 'clone']);

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }) {
    strapi.documents.use((context, next) => {
      if (context.uid !== homepageUid || !galleryWriteActions.has(context.action)) {
        return next();
      }

      // Validate the saved image count so partial updates and media operations
      // are checked the same way. A failed check rolls back the write.
      return strapi.db.transaction(async () => {
        const result = await next();
        const entries = result?.entries ?? (result ? [result] : []);

        if (entries.length > 0) {
          const homepages = await strapi.db.query(homepageUid).findMany({
            select: ['id'],
            where: { id: { $in: entries.map(({ id }) => id) } },
            populate: {
              gallerySection: {
                select: ['id'],
                populate: { image: { select: ['id'] } },
              },
            },
          });

          if (homepages.some(({ gallerySection }) => gallerySection?.image?.length > galleryImageLimit)) {
            const message = `La sección de galería admite un máximo de ${galleryImageLimit} imágenes.`;
            throw new errors.ValidationError(message, {
              errors: [{ path: ['gallerySection', 'image'], message, name: 'ValidationError' }],
            });
          }
        }

        return result;
      });
    });
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap(/*{ strapi }*/) {},
};
