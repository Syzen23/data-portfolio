import { getApiDocs } from '@/lib/swagger';
import ReactSwagger from '@/components/ReactSwagger';

export const metadata = {
  title: 'API Documentation - Data Portfolio',
};

/**
 * This Server Component page serves as the home for the API documentation.
 * 
 * 1. It calls getApiDocs() on the server to generate the Swagger specification (JSON).
 * 2. Spesifikasi tersebut kemudian di-passing (dikirim) ke komponen ReactSwagger (Client Component) 
 *    agar bisa dirender menjadi antarmuka UI interaktif di browser.
 */
export default async function IndexPage() {
  const spec = await getApiDocs();
  
  return (
    <section className="container mx-auto p-4">
      {/* 
        Komponen ReactSwagger akan menampilkan UI Swagger. 
        We send the 'spec' containing descriptions of all our APIs. 
      */}
      <ReactSwagger spec={spec} />
    </section>
  );
}
