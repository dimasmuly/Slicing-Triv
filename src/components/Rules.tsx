import { SectionTitle } from './SectionTitle';

export function Rules() {
  return (
    <section className="rules">
      <div className="container">
        <SectionTitle>PERATURAN KOMPETISI</SectionTitle>

        <details className="rule" open>
          <summary>General Rules</summary>
          <ol>
            <li>Wajib memiliki Akun Triv</li>
            <li>
              Lakukan transaksi untuk mendapatkan persentase keuntungan sebesar-besarnya selama periode kompetisi.
            </li>
            <li>Periode kompetisi dimulai pada 20 Juni 2022 - 20 Juli 2022</li>
            <li>Kompetisi ini diberlakukan untuk seluruh member Triv tanpa terkecuali.</li>
            <li>
              Pemenang Side Quest (Juara Harapan) bisa diraih dengan mengikuti aturan di halaman Triv Quest Reward
            </li>
            <li>
              Gabung dengan komunitas member Triv lainnya di <a href="https://t.me/TrivofficialGroup">Telegram</a>{' '}
              untuk mendapatkan update seputar market untuk membantumu menganalisa pergerakan harga.
            </li>
            <li>
              Follow social media Triv <a href="https://www.instagram.com/trivindo/?hl=id">Instagram</a> dan{' '}
              <a href="https://www.facebook.com/TrivIndonesia/">Facebook</a> untuk mendapatkan update seputar pemenang
              Mingguan.
            </li>
          </ol>
        </details>

        <details className="rule" open>
          <summary>Requirement</summary>
          <ul>
            <li>Peserta harus memiliki KTP</li>
            <li>Peserta boleh perorangan maupun korporasi</li>
            <li>Internal Triv tidak diikutkan dalam kompetisi</li>
            <li>Peserta hanya melakukan transaksi jual beli saja (staking dan gadai tidak termasuk)</li>
            <li>Hasil Likuidasi posisi di atas tanggal 20 Juli 2022 tidak dihitung</li>
          </ul>
        </details>
      </div>
    </section>
  );
}
