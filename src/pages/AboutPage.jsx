import about from "../assets/about.svg";
const AboutPage = () => {
  return (
    <>
      <title>Hakkımda - kdramalarım</title>
      <h1 className="text-3xl font-bold mb-4">Hakkımda</h1>
      <div className="flex flex-col lg:flex-row gap-6 items-center">
        <img className="h-[200px] w-full" src={about} alt="" />

        <div className="text-sm sm:text-base flex flex-col gap-6">
          <p>
            Çocuk yaştayken, TRT'nin yayımladığı tarihi Kore dizileriyle
            başlayan serüveni, büyüdükçe internetle tanışmasıyla gelişen; o
            zamanlar yavaş bağlantı hızıyla izlediği 360p görüntülerde 4K
            tadında kalite bulan, şimdilerde Netflix vb. platformlarda
            dilediğince K-Drama izleyebilen yeni mezun bir bilgisayar
            mühendisiyim.
          </p>
          

          <p>
            İncelemeler, diziyi izlemiş olanlar içindir. Baştan aşağı <strong>spoiler</strong> içerir. Çoğunlukla dizinin konusu, özeti gibi bilgiler yer almaz. Yazılar dağınık, yetersiz ve kısa olabilir. Amacım kendi kafamı boşaltmak yani öncelikle kendim için yazıyorum.
          </p>

          <p>
            Şikayet ve önerileriniz için mail atabilirsiniz:{" "}
            {<strong>admin@kdramalarim.com</strong>}
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
