import Link from "next/link";

export function Footer() {
  return (
    <footer className="print:hidden border-t border-stone-200 py-8 text-center text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
      <p>SQLCODEX — tarayıcında çalışan, ücretsiz Türkçe SQL öğrenme platformu.</p>
      <p className="mt-2">
        <Link href="/gizlilik" className="hover:text-stone-700 hover:underline dark:hover:text-stone-200">
          Gizlilik Politikası
        </Link>
      </p>
    </footer>
  );
}
