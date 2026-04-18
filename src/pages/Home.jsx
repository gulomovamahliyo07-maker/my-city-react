import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export function Home() {
  return (
    <div>
      {/* HEADER */}
      <Header />

      {/* SECTION */}
      <section style={{ padding: "20px" }}>
        <div style={{ textAlign: "center" }}>
          <img
            src="https://samarkandtourism.uz/static/assets/images/logos/SAM.png"
            alt="Samarqand logo"
            width="40%"
          />
        </div>

        <hr style={{ width: "200px", borderColor: "red", margin: "20px auto" }} />

        <h2>Shahrim haqida</h2>
        <p>
          Mening shahrim "yer yuzining sayqali" deb atalgan – Samarqand.
          Bu shahar qadimiy tarixga ega bo‘lib, o‘zining betakror me’morchiligi
          va boy madaniyati bilan mashhur.
        </p>

        <img
          src="https://yuz.uz/imageproxy/980x/https://yuz.uz/file/news/831103401c63a6e6a5911dce67b8bd6d.jpg"
          alt="Samarqand"
          width="100%"
          style={{ margin: "20px 0" }}
        />

        <h3>Diqqatga sazovor joylar</h3>
        <ul>
          <li>✔️ Registon maydoni</li>
          <li>✔️ Shohi Zinda majmuasi</li>
          <li>✔️ Bibixonim masjidi</li>
          <li>✔️ Guri Amir maqbarasi</li>
        </ul>

        <h3>Samarqand oshxonasi</h3>
        <ul>
          <li>Samarqand noni</li>
          <li>Samarqandcha palov</li>
          <li>Siyob bozori</li>
        </ul>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}