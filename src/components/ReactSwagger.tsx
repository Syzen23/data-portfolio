'use client';

import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

type Props = {
  spec: Record<string, any>;
};

/**
 * Komponen ini adalah "Client Component" ('use client') karena Swagger UI
 * membutuhkan eksekusi JavaScript di sisi browser (client-side) untuk merender interaksinya.
 * 
 * Komponen ini menerima 'spec' (spesifikasi Swagger JSON) yang di-generate dari server,
 * lalu menampilkannya menjadi halaman UI interaktif.
 */
function ReactSwagger({ spec }: Props) {
  return <SwaggerUI spec={spec} />;
}

export default ReactSwagger;
