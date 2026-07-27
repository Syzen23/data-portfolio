import { getApiDocs } from '@/lib/swagger';
import ReactSwagger from '@/components/ReactSwagger';

export const metadata = {
  title: 'API Documentation - Data Portfolio',
};

/**
 * Halaman Server Component ini berfungsi sebagai rumah untuk dokumentasi API.
 * 
 * 1. Ia memanggil fungsi getApiDocs() dari server untuk men-generate spesifikasi Swagger (JSON).
 * 2. Spesifikasi tersebut kemudian di-passing (dikirim) ke komponen ReactSwagger (Client Component) 
 *    agar bisa dirender menjadi antarmuka UI interaktif di browser.
 */
export default async function IndexPage() {
  const spec = await getApiDocs();
  
  return (
    <section className="container mx-auto p-4">
      {/* 
        Komponen ReactSwagger akan menampilkan UI Swagger. 
        Kita mengirimkan 'spec' yang berisi deskripsi seluruh API kita. 
      */}
      <ReactSwagger spec={spec} />
    </section>
  );
}
