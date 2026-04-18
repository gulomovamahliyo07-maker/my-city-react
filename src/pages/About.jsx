import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export function About() {
  return (
    <div>
      {/* HEADER */}
      <Header />

      {/* SECTION */}
      <section style={{ padding: "20px" }}>
        <h2>Samarqand haqida batafsil</h2>

        <p>
          Samarqand – dunyoning eng qadimiy shaharlaridan biri bo‘lib,
          uning tarixi ming yilliklarga borib taqaladi. Bu shahar Buyuk
          Ipak yo‘lining muhim markazlaridan biri bo‘lgan.
        </p>

        <img
          src="https://uzbekistan.travel/storage/app/media/fed/cropped-images/samarkand-57-0-0-0-0-1582624199.jpg"
          alt="Samarqand"
          width="100%"
          style={{ margin: "20px 0" }}
        />

        <p>
          XXI asr boshlarida Samarqand UNESCO Umumjahon merosi ro‘yxatiga
          "Samarqand – madaniyatlar chorrahasi" nomi bilan kiritilgan.
        </p>

        <h3>Mashhur obidalar</h3>
        <ul>
          <li>✔️ Guri Amir maqbarasi</li>
          <li>✔️ Shohi Zinda majmuasi</li>
          <li>✔️ Bibixonim masjidi</li>
          <li>✔️ Afrosiyob qadimiy shahri</li>
        </ul>

        <img
          src="https://uzbekistan.travel/storage/app/media/fed/samarkand/cropped-images/samarkand-39-0-0-0-0-1583737273.jpg"
          alt="Gur Amir"
          width="100%"
          style={{ margin: "20px 0" }}
        />

        <h3>Madaniyat va hayot tarzi</h3>
        <p>
          Samarqand aholisi mehmondo‘stligi bilan mashhur. Shahar milliy
          taomlari, ayniqsa palov va nonlari bilan ajralib turadi.
        </p>

        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <img
            src="https://aniq.uz/photos/news/DYvpJWxyD5bnhKP.jpeg"
            alt=""
            width="33%"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfx674CKtg9niFW7dIB7qa97-iRjcPih-55g&s"
            alt=""
            width="33%"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKbrWi-9CB9iY7MxQvdoXWfGZZ1J5OoGIBPA&s"
            alt=""
            width="33%"
          />
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <a href="https://samarkandtourism.uz/" target="_blank" rel="noreferrer">
            <button>Batafsil</button>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}