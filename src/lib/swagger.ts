import { createSwaggerSpec } from 'next-swagger-doc';

/**
 * Fungsi ini digunakan untuk mengatur konfigurasi dasar dari dokumentasi Swagger kita.
 * Konfigurasi ini mendefinisikan nama API, versi, dan folder mana saja yang berisi komentar JSDoc
 * yang harus dibaca oleh Swagger (dalam hal ini, folder `src/app/api`).
 */
export const getApiDocs = async () => {
  const spec = createSwaggerSpec({
    apiFolder: 'src/app/api', // Folder di mana kita menaruh API kita (Next.js App Router)
    definition: {
      openapi: '3.0.0', // Versi OpenAPI (standar dari Swagger)
      info: {
        title: 'Data Portfolio API', // Judul dokumentasi API
        version: '1.0.0', // Versi API kita
        description: 'Dokumentasi API untuk project Headless Data Portfolio. Digunakan untuk menyuplai data ke frontend.',
      },
      // components bisa digunakan untuk mendefinisikan schema atau format keamanan (misal JWT, tapi kita belum pakai)
      components: {},
      security: [],
    },
  });
  
  return spec;
};
