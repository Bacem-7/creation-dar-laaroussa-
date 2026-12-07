/* ============================================================
   profile.js  —  LE SEUL FICHIER À MODIFIER
   - Valeur vide ("") = le bouton disparaît.
   - Les textes {fr:"", en:"", ar:""} s’affichent selon la langue choisie.
   ============================================================ */
const P = {
  langues:    ["fr", "en", "ar"],                     // langues proposées (enlever une pour la masquer)
  langueDefaut: "fr",                                 // langue à l’ouverture

  nom:       "Création Dar Laaroussa",                // ou {fr:"...", en:"...", ar:"دار العروسة"}
  accroche:  {fr:"L’élégance de votre grand jour", en:"The elegance of your big day", ar:"أناقة يومكم المميز"},
  metier:    {fr:"Création & mode · Mariage", en:"Design & fashion · Wedding", ar:"تصميم وأزياء · أعراس"},
  bio: {
    fr:"Des créations raffinées pour sublimer vos plus beaux moments. Contactez-nous pour une commande ou un rendez-vous.",
    en:"Refined creations to make your most beautiful moments shine. Contact us to place an order or book an appointment.",
    ar:"إبداعات راقية تزيّن أجمل لحظاتكم. تواصلوا معنا لتقديم طلب أو حجز موعد."
  },
  photo:     "logo.jpg",                              // logo ou photo carrée, à côté du fichier

  telephone: "+21600000000",                          // à remplacer
  whatsapp:  "21600000000",                           // à remplacer (chiffres seulement)
  message: {                                          // message pré-écrit dans WhatsApp
    fr:"Bonjour, je voudrais plus d’informations sur vos créations.",
    en:"Hello, I would like more information about your creations.",
    ar:"مرحبا، أريد المزيد من المعلومات حول إبداعاتكم."
  },
  instagram: "https://www.instagram.com/creation_dar_laaroussa?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==",
  facebook:  "https://www.facebook.com/share/18vRhH8sfD//",             // à remplacer par le lien de la page
  tiktok:    "https://www.tiktok.com/@boutique.el.yassm?_r=1&_t=ZS-9C1aD9SwsPB/",               // à remplacer par le lien du compte

  adresse:   {fr:"Tunisie", en:"Tunisia", ar:"تونس"},  // mettre l’adresse complète
  horaires:  {fr:"Lun – Sam · 9h – 18h", en:"Mon – Sat · 9am – 6pm", ar:"الإثنين – السبت · 9 ص – 6 م"},

  createur:  "tapora_shop",                           // nom de votre page Instagram (sans @), vide = masqué
  galerie: [                                          // photos de vos réalisations
    "photos/1.jpg", "photos/2.jpg", "photos/3.jpg",
    "photos/4.jpg", "photos/5.jpg", "photos/6.jpg"
  ]
};
