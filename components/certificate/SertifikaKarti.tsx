interface SertifikaKartiProps {
  ad: string;
  tarih: string;
  id: string;
  arkaPlan: string;
  altinTema?: boolean;
}

/** "Tümü tamamlandı" sertifikasındaki altın başlıklarla eşleşen dolgu/ana hat renkleri. */
const ALTIN_METIN_STIL = {
  color: "#ffd700",
  WebkitTextStroke: "0.035em #806c00",
} as const;

/** Her sertifika türünün kendi şablonu var (cert_type ile aynı dosya adı). */
export function sertifikaGorseli(tur: string): string {
  return `/sertifikalar/${tur}.png`;
}

/**
 * Şablon görseline yüzde bazlı metin bindirme yapar. Kurs satırı ve
 * "EARNED ON:" / "ID:" etiketleri görselde basılı; koddan yalnızca ad, tarih
 * ve ID yazılıyor. Konumlar 2000x1414 görsel üzerinde piksel ölçümüyle
 * kalibre edildi.
 */
export function SertifikaKarti({ ad, tarih, id, arkaPlan, altinTema = false }: SertifikaKartiProps) {
  const altBilgiSinifi = `font-open-sans absolute -translate-y-1/2 whitespace-nowrap ${altinTema ? "font-semibold" : "text-stone-600"}`;
  const altinStil = altinTema ? ALTIN_METIN_STIL : {};

  return (
    <div className="sertifika-yazdir-alani relative mx-auto w-full max-w-3xl [container-type:inline-size]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={arkaPlan} alt="" className="h-auto w-full select-none" draggable={false} />

      <p
        className="font-script absolute inset-x-0 text-center text-stone-900"
        style={{ top: "47%", fontSize: "7.2cqw", lineHeight: 1 }}
      >
        {ad}
      </p>

      <p className={altBilgiSinifi} style={{ top: "80.2%", left: "27%", fontSize: "1.5cqw", ...altinStil }}>
        {tarih}
      </p>

      <p className={altBilgiSinifi} style={{ top: "82.95%", left: "19.6%", fontSize: "1.5cqw", ...altinStil }}>
        {id}
      </p>
    </div>
  );
}
