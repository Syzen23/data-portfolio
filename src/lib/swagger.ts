import { createSwaggerSpec } from 'next-swagger-doc';

/**
 * This function configures the basic Swagger documentation settings.
 * It defines the API name, version, and folders containing the JSDoc comments
 * that Swagger should read (in this case, the `src/app/api` folder).
 */
export const getApiDocs = async () => {
  const spec = createSwaggerSpec({
    apiFolder: 'src/app/api', // Folder di mana kita menaruh API kita (Next.js App Router)
    definition: {
      openapi: '3.0.0', // OpenAPI version (Swagger standard)
      info: {
        title: 'Data Portfolio API', // Judul dokumentasi API
        version: '1.0.0', // Versi API kita
        description: 'API documentation for the Headless Data Portfolio project. Used to provide data to the frontend.',
      },
      // Components can define schemas or security formats (such as JWT, which is not used yet).
      components: {},
      security: [],
    },
  });
  
  return spec;
};
