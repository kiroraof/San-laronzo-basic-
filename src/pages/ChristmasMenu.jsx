import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Expand, Sparkles, X } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { pickLang } from '../data/menuData'
import { restaurant } from '../data/restaurantConfig'

const CHRISTMAS_MENUS = [
  {
    id: 'kerstmenu-1',
    title: 'Kerstmenu I',
    price: '€ 79,–',
    perPerson: {
      nl: 'per persoon',
      en: 'per person',
      it: 'a persona',
      es: 'por persona',
      pl: 'za osobę',
      fr: 'par personne',
      de: 'pro Person',
    },
    poster: '/image/christmas/kerstmenu-1.webp',
    courses: [
      {
        label: {
          nl: 'APERITIEF',
          en: 'APERITIF',
          it: 'APERITIVO',
          es: 'APERITIVO',
          pl: 'APERITIF',
          fr: 'APÉRITIF',
          de: 'APERITIF',
        },
        name: {
          nl: 'Glas feestelijke Prosecco',
          en: 'Glass of festive Prosecco',
          it: 'Calice di Prosecco festivo',
          es: 'Copa de Prosecco festivo',
          pl: 'Kieliszek świątecznego Prosecco',
          fr: 'Verre de Prosecco festif',
          de: 'Glas festlicher Prosecco',
        },
      },
      {
        label: {
          nl: 'VOORGERECHT',
          en: 'STARTER',
          it: 'ANTIPASTO',
          es: 'ENTRANTE',
          pl: 'PRZYSTAWKA',
          fr: 'ENTRÉE',
          de: 'VORSPEISE',
        },
        name: {
          nl: 'Rundercarpaccio met truffelmayonaise',
          en: 'Beef carpaccio with truffle mayonnaise',
          fr: 'Carpaccio de bœuf à la mayonnaise à la truffe',
          de: 'Rindercarpaccio mit Trüffelmayonnaise',
        },
        description: {
          nl: 'Dun gesneden ossenhaas met rucola, pijnboompitten, Parmezaanse kaas en truffelmayonaise.',
          en: 'Thinly sliced beef tenderloin with arugula, pine nuts, Parmesan cheese and truffle mayonnaise.',
          fr: 'Fines tranches de filet de bœuf, roquette, pignons de pin, parmesan et mayonnaise à la truffe.',
          de: 'Hauchdünnes Rinderfilet mit Rucola, Pinienkernen, Parmesan und Trüffelmayonnaise.',
        },
        wine: 'Prosecco Superiore DOCG (Brut) / Barbera d’Asti',
      },
      {
        label: {
          nl: 'HOOFDGERECHT',
          en: 'MAIN COURSE',
          it: 'PIATTO PRINCIPALE',
          es: 'PLATO PRINCIPAL',
          pl: 'DANIE GŁÓWNE',
          fr: 'PLAT PRINCIPAL',
          de: 'HAUPTGANG',
        },
        name: {
          nl: 'Gebraden hertenrugfilet met wild-rodewijnsaus',
          en: 'Roasted venison loin with rich red wine game sauce',
          fr: 'Filet de cerf rôti, sauce au vin rouge',
          de: 'Gebratenes Hirschrückenfilet mit Wild-Rotweinsauce',
        },
        description: {
          nl: 'Rosé gebraden hertenrugfilet geserveerd met een rijke wild-rodewijnsaus, romige aardappelgratin en gekaramelliseerde witlof.',
          en: 'Pink-roasted venison loin served with rich red wine jus, creamy potato gratin and caramelized chicory.',
          fr: 'Filet de cerf rôti rosé, jus corsé au vin rouge, gratin dauphinois crémeux et endives caramélisées.',
          de: 'Rosa gebratenes Hirschrückenfilet mit feiner Rotweinsauce, cremigem Kartoffelgratin und karamellisiertem Chicorée.',
        },
        wine: 'Valpolicella Ripasso Superiore / Barolo',
      },
      {
        label: {
          nl: 'NAGERECHT',
          en: 'DESSERT',
          it: 'DOLCE',
          es: 'POSTRE',
          pl: 'DESER',
          fr: 'DESSERT',
          de: 'DESSERT',
        },
        name: {
          nl: 'Vanille panna cotta met vers fruit en mangosaus',
          en: 'Vanilla panna cotta with fresh fruit and mango sauce',
          fr: 'Panna cotta à la vanille, fruits frais et coulis de mangue',
          de: 'Vanille-Panna-Cotta mit frischem Obst und Mangosauce',
        },
        description: {
          nl: 'Zijdezachte Italiaanse roompudding met verse blauwe bessen, aardbeien en mangosaus.',
          en: 'Silky Italian cream pudding with fresh blueberries, strawberries and mango sauce.',
          fr: 'Crème italienne onctueuse aux myrtilles fraîches, fraises et coulis de mangue.',
          de: 'Seidiger italienischer Sahnepudding mit frischen Blaubeeren, Erdbeeren und Mangosauce.',
        },
        wine: 'Moscato d’Asti DOCG / Brachetto d’Acqui',
      },
    ],
  },
  {
    id: 'kerstmenu-2',
    title: 'Kerstmenu II',
    price: '€ 76,–',
    perPerson: {
      nl: 'per persoon',
      en: 'per person',
      it: 'a persona',
      es: 'por persona',
      pl: 'za osobę',
      fr: 'par personne',
      de: 'pro Person',
    },
    poster: '/image/christmas/kerstmenu-2.webp',
    courses: [
      {
        label: {
          nl: 'APERITIEF',
          en: 'APERITIF',
          it: 'APERITIVO',
          es: 'APERITIVO',
          pl: 'APERITIF',
          fr: 'APÉRITIF',
          de: 'APERITIF',
        },
        name: {
          nl: 'Glas feestelijke Prosecco',
          en: 'Glass of festive Prosecco',
          it: 'Calice di Prosecco festivo',
          es: 'Copa de Prosecco festivo',
          pl: 'Kieliszek świątecznego Prosecco',
          fr: 'Verre de Prosecco festif',
          de: 'Glas festlicher Prosecco',
        },
      },
      {
        label: {
          nl: 'VOORGERECHT',
          en: 'STARTER',
          it: 'ANTIPASTO',
          es: 'ENTRANTE',
          pl: 'PRZYSTAWKA',
          fr: 'ENTRÉE',
          de: 'VORSPEISE',
        },
        name: {
          nl: 'Vitello Tonnato',
          en: 'Vitello Tonnato',
          fr: 'Vitello Tonnato',
          de: 'Vitello Tonnato',
        },
        description: {
          nl: 'Dun gesneden kalfsfricandeau met een romige tonijnmayonaise, kappertjes en rucola.',
          en: 'Thinly sliced veal with creamy tuna mayonnaise, capers and arugula.',
          fr: 'Fines tranches de veau, mayonnaise crémeuse au thon, câpres et roquette.',
          de: 'Fein geschnittenes Kalbfleisch mit cremiger Thunfischmayonnaise, Kapern und Rucola.',
        },
        wine: 'Pinot Grigio',
      },
      {
        label: {
          nl: 'HOOFDGERECHT',
          en: 'MAIN COURSE',
          it: 'PIATTO PRINCIPALE',
          es: 'PLATO PRINCIPAL',
          pl: 'DANIE GŁÓWNE',
          fr: 'PLAT PRINCIPAL',
          de: 'HAUPTGANG',
        },
        name: {
          nl: 'Op de huid gebakken zeebaarsfilet met saffraansaus',
          en: 'Pan-seared sea bass fillet with saffron sauce',
          fr: 'Filet de bar rôti sur peau, sauce au safran',
          de: 'Auf der Haut gebratenes Wolfsbarschfilet mit Safransauce',
        },
        description: {
          nl: 'Krokant gebakken zeebaars geserveerd met een zachte saffraan-wittewijnsaus, groene asperges en rozemarijn-aardappeltjes uit de oven.',
          en: 'Crispy pan-seared sea bass served with gentle saffron white wine sauce, green asparagus and oven-roasted rosemary potatoes.',
          fr: 'Bar croustillant servi avec une sauce douce au safran et vin blanc, asperges vertes et pommes de terre rôties au romarin.',
          de: 'Knusprig gebratener Wolfsbarsch mit feiner Safran-Weißweinsauce, grünem Spargel und Rosmarinkartoffeln aus dem Ofen.',
        },
        wine: 'Vermentino di Sardegna',
      },
      {
        label: {
          nl: 'NAGERECHT',
          en: 'DESSERT',
          it: 'DOLCE',
          es: 'POSTRE',
          pl: 'DESER',
          fr: 'DESSERT',
          de: 'DESSERT',
        },
        name: {
          nl: 'Klassieke huisgemaakte Tiramisu',
          en: 'Classic homemade Tiramisu',
          fr: 'Tiramisu classique fait maison',
          de: 'Klassisches hausgemachtes Tiramisu',
        },
        description: {
          nl: 'Luchtige mascarponecrème met in espresso en Amaretto gedrenkte lange vingers en cacao.',
          en: 'Light mascarpone cream with ladyfingers soaked in espresso and Amaretto, dusted with cocoa.',
          fr: 'Crème légère au mascarpone, biscuits cuillère imbibés d’espresso et d’Amaretto, cacao.',
          de: 'Luftige Mascarponecreme mit in Espresso und Amaretto getränkten Löffelbiskuits und Kakao.',
        },
        wine: 'Recioto della Valpolicella',
      },
    ],
  },
  {
    id: 'kerstmenu-3',
    title: 'Kerstmenu III',
    price: '€ 76,–',
    perPerson: {
      nl: 'per persoon',
      en: 'per person',
      it: 'a persona',
      es: 'por persona',
      pl: 'za osobę',
      fr: 'par personne',
      de: 'pro Person',
    },
    poster: '/image/christmas/kerstmenu-3.webp',
    courses: [
      {
        label: {
          nl: 'APERITIEF',
          en: 'APERITIF',
          it: 'APERITIVO',
          es: 'APERITIVO',
          pl: 'APERITIF',
          fr: 'APÉRITIF',
          de: 'APERITIF',
        },
        name: {
          nl: 'Glas feestelijke Prosecco',
          en: 'Glass of festive Prosecco',
          it: 'Calice di Prosecco festivo',
          es: 'Copa de Prosecco festivo',
          pl: 'Kieliszek świątecznego Prosecco',
          fr: 'Verre de Prosecco festif',
          de: 'Glas festlicher Prosecco',
        },
      },
      {
        label: {
          nl: 'VOORGERECHT',
          en: 'STARTER',
          it: 'ANTIPASTO',
          es: 'ENTRANTE',
          pl: 'PRZYSTAWKA',
          fr: 'ENTRÉE',
          de: 'VORSPEISE',
        },
        name: {
          nl: 'Tartaar van gerookte zalm',
          en: 'Smoked salmon tartare',
          fr: 'Tartare de saumon fumé',
          de: 'Tatar vom geräucherten Lachs',
        },
        description: {
          nl: 'Fijngehakte gerookte zalm met avocado, verse dille en frisse citroenmayonaise.',
          en: 'Finely chopped smoked salmon with avocado, fresh dill and zesty lemon mayonnaise.',
          fr: 'Saumon fumé finement haché, avocat, aneth frais et mayonnaise au citron.',
          de: 'Fein gehackter Räucherlachs mit Avocado, frischem Dill und Zitronenmayonnaise.',
        },
        wine: 'Pinot Bianco (Alto Adige)',
      },
      {
        label: {
          nl: 'HOOFDGERECHT',
          en: 'MAIN COURSE',
          it: 'PIATTO PRINCIPALE',
          es: 'PLATO PRINCIPAL',
          pl: 'DANIE GŁÓWNE',
          fr: 'PLAT PRINCIPAL',
          de: 'HAUPTGANG',
        },
        name: {
          nl: 'Gebraden eendenborstfilet met Grand Marnier-sinaasappelsaus',
          en: 'Roasted duck breast with Grand Marnier orange sauce',
          fr: 'Magret de canard rôti, jus à l’orange et Grand Marnier',
          de: 'Gebratene Entenbrust mit Grand-Marnier-Orangensauce',
        },
        description: {
          nl: 'Op de huid krokant gebakken eendenborst, geserveerd met een rijke jus van sinaasappel en Grand Marnier, roseval aardappelen met rozemarijn uit de oven en spruitjes met spekjes.',
          en: 'Crispy-skinned duck breast served with rich orange and Grand Marnier jus, oven-roasted rosemary roseval potatoes and Brussels sprouts with bacon.',
          fr: 'Magret de canard rôti sur peau, jus riche à l’orange et Grand Marnier, pommes de terre grenailles au romarin et choux de Bruxelles aux lardons.',
          de: 'Knusprig gebratene Entenbrust mit feiner Orangen-Grand-Marnier-Jus, Rosmarinkartoffeln aus dem Ofen und Rosenkohl mit Speck.',
        },
        wine: 'Chianti Classico Riserva',
      },
      {
        label: {
          nl: 'NAGERECHT',
          en: 'DESSERT',
          it: 'DOLCE',
          es: 'POSTRE',
          pl: 'DESER',
          fr: 'DESSERT',
          de: 'DESSERT',
        },
        name: {
          nl: 'Chocolade lavacake met vanille-ijs',
          en: 'Chocolate lava cake with vanilla ice cream',
          fr: 'Fondant au chocolat cœur coulant et glace vanille',
          de: 'Schokoladen-Lavakuchen mit Vanilleeis',
        },
        description: {
          nl: 'Warm chocoladetaartje met een vloeibare kern, geserveerd met ambachtelijk vanille-ijs en gekaramelliseerde sinaasappelzeste.',
          en: 'Warm chocolate cake with a molten center, served with artisan vanilla ice cream and caramelized orange zest.',
          fr: 'Gâteau au chocolat chaud au cœur coulant, servi avec une glace vanille artisanale et zeste d’orange caramélisé.',
          de: 'Warmer Schokoladenkuchen mit flüssigem Kern, serviert mit feinem Vanilleeis und karamellisierter Orangenzeste.',
        },
        wine: 'Brachetto d’Acqui',
      },
    ],
  },
]

const PAGE_COPY = {
  nl: {
    docTitle: 'Kerstmenu | San Lorenzo Ristorante Haarlem',
    eyebrow: 'KERST & FEESTDAGEN / SAN LORENZO',
    title: 'Onze Kerstmenu’s',
    lead: 'Fijne feestdagen en een gelukkig nieuwjaar! Vier Kerst samen aan tafel met één van onze drie feestelijke driegangen menu’s inclusief een glas Prosecco.',
    winePrefix: 'Wijnadvies:',
    viewCard: 'Bekijk originele kaart',
    backHome: 'Terug naar home',
    ctaTitle: 'Reserveer uw kersttafel bij San Lorenzo',
    ctaBtn: 'Reserveer voor Kerst',
  },
  en: {
    docTitle: 'Christmas Menu | San Lorenzo Ristorante Haarlem',
    eyebrow: 'CHRISTMAS & HOLIDAYS / SAN LORENZO',
    title: 'Our Christmas Menus',
    lead: 'Merry Christmas & Happy New Year! Celebrate the holidays together around our table with one of three festive three-course menus including a glass of Prosecco.',
    winePrefix: 'Wine pairing:',
    viewCard: 'View menu card',
    backHome: 'Back to home',
    ctaTitle: 'Reserve your Christmas table at San Lorenzo',
    ctaBtn: 'Reserve for Christmas',
  },
  fr: {
    docTitle: 'Menu de Noël | San Lorenzo Ristorante Haarlem',
    eyebrow: 'NOËL & FÊTES / SAN LORENZO',
    title: 'Nos Menus de Noël',
    lead: 'Joyeux Noël et Bonne Année ! Célébrez les fêtes autour de notre table avec l’un de nos trois menus festifs en trois services accompagnés d’un verre de Prosecco.',
    winePrefix: 'Accord mets & vin :',
    viewCard: 'Voir la carte originale',
    backHome: 'Retour à l’accueil',
    ctaTitle: 'Réservez votre table de Noël chez San Lorenzo',
    ctaBtn: 'Réserver pour Noël',
  },
  de: {
    docTitle: 'Weihnachtsmenü | San Lorenzo Ristorante Haarlem',
    eyebrow: 'WEIHNACHTEN & FEIERTAGE / SAN LORENZO',
    title: 'Unsere Weihnachtsmenüs',
    lead: 'Frohe Weihnachten und ein glückliches neues Jahr! Feiern Sie die Festtage an unserem Tisch mit einem unserer drei festlichen Drei-Gänge-Menüs inklusive einem Glas Prosecco.',
    winePrefix: 'Weinempfehlung:',
    viewCard: 'Originalkarte ansehen',
    backHome: 'Zurück zur Startseite',
    ctaTitle: 'Reservieren Sie Ihren Weihnachtstisch bei San Lorenzo',
    ctaBtn: 'Für Weihnachten reservieren',
  },
  it: {
    docTitle: 'Menu di Natale | San Lorenzo Ristorante Haarlem',
    eyebrow: 'NATALE & FESTIVITÀ / SAN LORENZO',
    title: 'I nostri Menu di Natale',
    lead: 'Buon Natale e Felice Anno Nuovo! Festeggia le festività a tavola con uno dei nostri tre menu natalizi di tre portate, incluso un calice di Prosecco.',
    winePrefix: 'Abbinamento vino:',
    viewCard: 'Vedi carta originale',
    backHome: 'Torna alla home',
    ctaTitle: 'Prenota il tuo tavolo di Natale da San Lorenzo',
    ctaBtn: 'Prenota per Natale',
  },
  es: {
    docTitle: 'Menú de Navidad | San Lorenzo Ristorante Haarlem',
    eyebrow: 'NAVIDAD Y FIESTAS / SAN LORENZO',
    title: 'Nuestros Menús de Navidad',
    lead: '¡Feliz Navidad y Próspero Año Nuevo! Celebra las fiestas en nuestra mesa con uno de nuestros tres menús festivos de tres platos con copa de Prosecco.',
    winePrefix: 'Maridaje:',
    viewCard: 'Ver carta original',
    backHome: 'Volver al inicio',
    ctaTitle: 'Reserva tu mesa de Navidad en San Lorenzo',
    ctaBtn: 'Reservar para Navidad',
  },
  pl: {
    docTitle: 'Menu Świąteczne | San Lorenzo Ristorante Haarlem',
    eyebrow: 'BOŻE NARODZENIE / SAN LORENZO',
    title: 'Nasze Menu Świąteczne',
    lead: 'Wesołych Świąt i Szczęśliwego Nowego Roku! Świętuj przy naszym stole z jednym z trzech świątecznych trzydaniowych menu z kieliszkiem Prosecco.',
    winePrefix: 'Dobór wina:',
    viewCard: 'Zobacz oryginalną kartę',
    backHome: 'Powrót na stronę główną',
    ctaTitle: 'Zarezerwuj świąteczny stolik w San Lorenzo',
    ctaBtn: 'Zarezerwuj na Święta',
  },
}

export default function ChristmasMenu() {
  const { lang, t } = useLanguage()
  const copy = PAGE_COPY[lang] || PAGE_COPY.nl
  const [selectedPoster, setSelectedPoster] = useState(null)

  useEffect(() => {
    document.title = copy.docTitle
  }, [copy.docTitle])

  useEffect(() => {
    if (!selectedPoster) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPoster(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedPoster])

  return (
    <main className="christmas-menu-page">
      <header className="page-banner">
        <div className="container">
          <p className="banner-eyebrow">
            <Sparkles size={13} strokeWidth={1.8} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            {copy.eyebrow}
          </p>
          <h1 className="banner-title">{copy.title}</h1>
          <p className="banner-lead">{copy.lead}</p>
          <div className="menu-banner-actions">
            <a
              className="btn-gold"
              href={restaurant.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.ctaBtn} <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
            <Link className="btn-light-outline" to="/">
              <ArrowLeft size={15} strokeWidth={1.75} />
              {copy.backHome}
            </Link>
          </div>
        </div>
      </header>

      <section className="written-menu-section">
        <div className="container">
          <div className="christmas-menus-grid">
            {CHRISTMAS_MENUS.map((menu) => (
              <article className="christmas-menu-card" key={menu.id}>
                <div className="christmas-menu-card-head">
                  <h2>{menu.title}</h2>
                  <div className="christmas-menu-price">
                    <strong>{menu.price}</strong>
                    <span>{pickLang(menu.perPerson, lang)}</span>
                  </div>
                </div>

                <div className="christmas-courses">
                  {menu.courses.map((course, idx) => (
                    <div className="christmas-course" key={idx}>
                      <span className="christmas-course-label">
                        {pickLang(course.label, lang)}
                      </span>
                      <h3>{pickLang(course.name, lang)}</h3>
                      {course.description && <p>{pickLang(course.description, lang)}</p>}
                      {course.wine && (
                        <p className="christmas-course-wine">
                          {copy.winePrefix} {course.wine}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="christmas-menu-card-foot">
                  <button
                    type="button"
                    className="inline-gold-link christmas-card-btn"
                    onClick={() => setSelectedPoster(menu)}
                  >
                    <Expand size={14} strokeWidth={1.75} />
                    {copy.viewCard}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="takeaway-banner">
        <div className="container takeaway-split">
          <div>
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 className="takeaway-title">{copy.ctaTitle}</h2>
          </div>
          <div className="takeaway-actions">
            <a
              className="btn-dark"
              href={restaurant.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.ctaBtn} <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
            <Link className="btn-gold-outline" to="/menu">
              {t.common.fullMenuCta} <ArrowUpRight size={15} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedPoster && (
          <motion.div
            className="dish-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPoster(null)}
          >
            <motion.div
              className="dish-modal photo-lightbox"
              role="dialog"
              aria-modal="true"
              aria-labelledby="kerst-poster-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="dish-modal-close"
                aria-label={t.common.closePhoto}
                onClick={() => setSelectedPoster(null)}
              >
                <X size={18} />
              </button>
              <div className="photo-lightbox-media">
                <img src={selectedPoster.poster} alt={selectedPoster.title} />
              </div>
              <div className="dish-modal-body">
                <h3 id="kerst-poster-title" className="photo-lightbox-title">
                  {selectedPoster.title} · {selectedPoster.price}{' '}
                  {pickLang(selectedPoster.perPerson, lang)}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
