import about from "../assets/about.svg";

const calculateUnemploymentMonths = () => {
  const graduationDate = new Date(2024, 9, 30); // 1 Temmuz 2023 (aylar 0-11)
  const now = new Date();
  
  return (now.getFullYear() - graduationDate.getFullYear()) * 12 + 
         (now.getMonth() - graduationDate.getMonth());
};

const AboutPage = () => {
  const unemploymentMonths = calculateUnemploymentMonths();
  return (
    <>
    <title>Hakkımda - kdramalarım</title>
      <h1 className="text-3xl font-bold mb-4">Hakkımda</h1>
      <div className="flex flex-col lg:flex-row gap-6 items-center">
        <img className="h-[200px] w-full" src={about} alt="" />

        <div className="text-sm sm:text-base flex flex-col gap-6">
          <p >
            Çocuk yaştayken, TRT'nin yayımladığı tarihi Kore dizileriyle
            başlayan serüveni, büyüdükçe internetle tanışmasıyla gelişen; o
            zamanlar yavaş bağlantı hızıyla izlediği 360p görüntülerde 4K
            tadında kalite bulan, şimdilerde Netflix vb. platformlarda
            dilediğince K-Drama izleyebilen yeni mezun {unemploymentMonths} aylık işsiz bir
            bilgisayar mühendisiyim.
          </p>
          <p>
            Bu projeyi hem kodlama pratiği yapmak hem de artık unutulmaya yüz
            tutmuş blog kültürünü yaşatmak amacıyla geliştirdim. Normalde
            inceleme ve yorumlarımı{" "}
            {
              <span className="text-[#81c14b] font-semibold hover:underline">
                <a
                  href="https://eksisozluk.com/biri/pennywise61"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ekşi sözlük
                </a>
              </span>
            }
            'te yazıyordum fakat orada çok dağınık gözüktüğünden böyle bir site
            yapma ihtiyacı hissettim. Ayrıca var olan ve pek çok etkileşim almış
            olan K-Drama sever içerik üreticilerinin siteleri tasarım açısından
            hiç güzel gözükmedi. Yani "Bir de böylesi var, bakın!" düşüncesi de
            etkili oldu.
          </p>

          <p>
            Şikayet ve önerileriniz için mail atabilirsiniz: {<span className="font-bold">admin@kdramalarim.com</span>}
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
