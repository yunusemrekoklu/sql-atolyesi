import { HUB_BASLIK_SINIFI, KART_SINIFI } from "@/lib/ui/kart";

export const metadata = { title: "Gizlilik Politikası" };

const PROSE_SINIFI =
  "prose prose-stone max-w-none dark:prose-invert " +
  "prose-headings:font-semibold prose-headings:tracking-tight " +
  "prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3 first:prose-h2:mt-0 " +
  "prose-strong:font-semibold prose-strong:text-stone-900 dark:prose-strong:text-white " +
  "prose-a:text-brand-orange prose-a:font-medium prose-a:no-underline hover:prose-a:underline " +
  "prose-ul:my-3 prose-li:my-1";

export default function GizlilikPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <header className={HUB_BASLIK_SINIFI}>
        <h1 className="text-2xl font-bold tracking-tight">Gizlilik Politikası</h1>
        <p className="mt-2 text-stone-600 dark:text-stone-300">Son güncelleme: 13 Aralık 2026</p>
      </header>

      <div className={`${KART_SINIFI} mt-6`}>
        <div className={PROSE_SINIFI}>
          <h2>Veri sorumlusu</h2>
          <p>
            SQLCODEX ücretsiz bir SQL öğrenme platformudur. Kişisel verilerinizle ilgili
            sorularınız için{" "}
            <a href="mailto:info@sqlcodex.com">info@sqlcodex.com</a> adresinden bize
            ulaşabilirsiniz.
          </p>

          <h2>Topladığımız veriler</h2>
          <p>
            <strong>Hesap bilgileri:</strong> E-posta adresinizle kayıt olduğunuzda
            e-posta adresinizi ve isteğe bağlı olarak adınızı alırız; şifreniz yalnızca
            geri döndürülemez şekilde özetlenmiş (hash) olarak saklanır. Google veya
            GitHub ile giriş yaptığınızda bu sağlayıcılardan e-posta adresinizi ve
            temel profil bilginizi alırız, o hesapların şifrelerini görmeyiz.
          </p>
          <p>
            <strong>Profil bilgileri:</strong> İsteğe bağlı olarak girdiğiniz görünen ad,
            yüklediğiniz profil fotoğrafı ve üniversite bilgisi.
          </p>
          <p>
            <strong>Öğrenme ve ilerleme verileri:</strong> Tamamladığınız dersler,
            çözdüğünüz alıştırmalar, sınav/quiz sonuçlarınız, mülakat ve dedektif vakası
            ilerlemeniz, kazandığınız puanlar ve sertifikalar.
          </p>
          <p>
            <strong>Teknik kayıtlar:</strong> Altyapı sağlayıcılarımız (Supabase ve
            Vercel), hizmetin çalışması ve güvenliği için IP adresi ve tarayıcı bilgisi
            gibi teknik kayıtlar tutabilir.
          </p>
          <p>
            <strong>Başkalarının görebildikleri:</strong> Lider tablosunda görünen
            adınız, üniversiteniz ve puanınız giriş yapmış kullanıcılara gösterilebilir.
            Sertifikanızın doğrulama bağlantısına sahip olan herkes, sertifikadaki adı
            ve tarihi görebilir.
          </p>

          <h2>Verilerinizi neden işliyoruz</h2>
          <ul>
            <li>Hesabınızı oluşturmak ve oturumunuzu yönetmek</li>
            <li>İlerlemenizi kaydedip cihazlar arasında senkronize etmek</li>
            <li>Lider tablosu ve sertifika gibi özellikleri sunmak</li>
            <li>Hesap güvenliğini sağlamak ve kötüye kullanımı önlemek</li>
          </ul>

          <h2>Verileriniz nerede saklanıyor</h2>
          <p>
            Tüm verileriniz Supabase altyapısında, Avrupa Birliği sınırları içinde
            (Frankfurt, Almanya) barındırılıyor. Site Vercel üzerinde çalışıyor.
            Veritabanı erişimi satır bazlı güvenlik kurallarıyla (RLS) korunuyor —
            varsayılan olarak yalnızca kendi verilerinize erişebilirsiniz.
          </p>

          <h2>Üçüncü taraflarla paylaşım</h2>
          <p>
            Verileriniz reklam amacıyla hiçbir üçüncü tarafla paylaşılmaz veya
            satılmaz. Google ve GitHub yalnızca giriş doğrulaması için kullanılır.
            Sitede reklam veya izleme (analytics) amaçlı hiçbir üçüncü taraf kodu
            çalışmaz.
          </p>

          <h2>Çerezler</h2>
          <p>
            Sadece oturumunuzu açık tutmak için gerekli, kimlik doğrulama amaçlı
            teknik çerezler kullanılır. Pazarlama veya izleme amaçlı çerez
            kullanılmaz.
          </p>

          <h2>Ne kadar süre saklıyoruz</h2>
          <p>
            Verileriniz hesabınız aktif olduğu sürece saklanır. Hesabınızın
            silinmesini talep ederseniz, ilişkili tüm verileriniz (ilerleme, puan
            ve sertifikalar dahil) makul bir süre içinde kalıcı olarak silinir.
          </p>

          <h2>Haklarınız</h2>
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında;
            verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin
            bilgi talep etme, düzeltilmesini veya silinmesini isteme ve bu
            işlemlerin üçüncü kişilere bildirilmesini isteme haklarına sahipsiniz.
            Bu haklarınızı kullanmak için{" "}
            <a href="mailto:info@sqlcodex.com">info@sqlcodex.com</a> adresinden bize
            ulaşabilirsiniz.
          </p>

          <h2>Değişiklikler</h2>
          <p>
            Bu politika zaman zaman güncellenebilir. Önemli değişiklikler
            olduğunda bu sayfadaki tarih güncellenecektir.
          </p>
        </div>
      </div>
    </div>
  );
}
