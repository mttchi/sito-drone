/* ------------------------------------------------------------------
   QUESTO È L'UNICO FILE DA MODIFICARE PER AGGIORNARE IL SITO.
   Cambia solo il testo tra virgolette. Per un apostrofo non serve nulla.
   ------------------------------------------------------------------ */
const SITO = {
  nome: "Quota 120",
  intro: "Fotografie e video aerei girati con il drone, per passione. Il nome viene dai 120 metri, l'altezza massima dal suolo per i voli in categoria aperta.",

  // Incolla gli indirizzi completi, es. "https://www.instagram.com/tuonome"
  instagram: "",
  youtube: "",

  // Metti i file nella cartella "foto" (JPG, lato lungo circa 2000 pixel).
  // Puoi aggiungere o togliere righe: la griglia si adatta da sola.
  foto: [
    { file: "foto/costa.jpg",  titolo: "Costa e macchia",    nota: "Ripresa a picco sulla baia" },
    { file: "foto/nebbia.jpg", titolo: "Mare di nebbia",     nota: "All'alba, sopra l'inversione" },
    { file: "foto/lago.jpg",   titolo: "Lago in quota",      nota: "Mattina, luce di lato" },
    { file: "foto/campi.jpg",  titolo: "Mosaico di campi",   nota: "Fine estate, dopo l'aratura" },
    { file: "foto/fiume.jpg",  titolo: "Canali intrecciati", nota: "Greto del fiume in magra" }
  ],

  // link: indirizzo del video su YouTube. copertina: un'immagine della cartella "foto".
  video: [
    { titolo: "Sopra la nebbia", nota: "Un'alba seguita dal decollo al sole pieno", copertina: "foto/copertina.jpg", link: "" },
    { titolo: "Lungo la costa",  nota: "Volo lento a filo di scogliera",             copertina: "foto/costa.jpg",     link: "" },
    { titolo: "Campi",           nota: "La pianura vista a perpendicolo",            copertina: "foto/campi.jpg",     link: "" }
  ],

  chiSono: [
    "Volo per il piacere di guardare i posti che conosco da un punto in cui non posso stare. Dall'alto una strada diventa un segno, un campo una tinta, un fiume un disegno che da terra non si legge.",
    "Preferisco le prime e le ultime ore del giorno, quando le ombre sono lunghe e il vento di solito è più calmo. Qui raccolgo le immagini e i video che mi va di riguardare."
  ],

  // Quando hai inserito il tuo materiale, metti "" per togliere l'avviso.
  avviso: "Immagini e testi sono provvisori: i paesaggi sono illustrazioni generate al computer, non fotografie."
};
