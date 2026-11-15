/* ============================================================
   LE GRAND DOU : tout le contenu du site (FR / EN)
   Modifier les textes ici uniquement.
   ============================================================ */
(function () {
  var MB = "https://www.meribel.net/";
  var DEST = "Résidence Le Grand Dou, Méribel-Mottaret, 73550 Les Allues";
  var D = encodeURIComponent(DEST);
  var gmTo = function (mode) { return "https://www.google.com/maps/dir/?api=1&destination=" + D + (mode ? "&travelmode=" + mode : ""); };
  var gmFrom = function (mode) { return "https://www.google.com/maps/dir/?api=1&origin=" + D + (mode ? "&travelmode=" + mode : ""); };
  var gmFromTo = function (o) { return "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(o) + "&destination=" + D; };
  var T = function (fr, en) { return { fr: fr, en: en }; };

  window.GD = {
    dest: DEST,
    mapEmbed: "https://www.google.com/maps?q=" + D + "&z=16&output=embed",
    youtube: "QogqSpcrfdc",
    reels: ["DTXgwlpCGhr", "DTbCeWTiJDi", "DeH5PQ1I_ZG", "Der19fNoXWe", "DBrdVmBCvQL", "DbSRVM3uvdh", "DZemzhQIle_"],
    apps: {
      ios: "https://apps.apple.com/fr/app/les-3-vall%C3%A9es/id344348247",
      android: "https://play.google.com/store/apps/details?id=com.cronostechnologies.skiplan&hl=fr"
    },

    /* ---------- Textes d'interface ---------- */
    ui: {
      fr: {
        "nav.stay": "Le séjour", "nav.explore": "Explorer", "nav.videos": "Vidéos", "nav.agenda": "Agenda", "nav.info": "Infos",
        "season.winter": "Hiver", "season.summer": "Été",
        "hero.kicker": "Méribel-Mottaret · 1750 m",
        "hero.slogan": "Au cœur du plus grand domaine skiable du monde",
        "hero.lead": "Un appartement rénové à 100 mètres des pistes",
        "hero.small": "Pistes, front de neige, restaurants, cinéma et commerces à deux pas. Balcon avec vue sur les montagnes.",
        "hero.cta": "Explorer le séjour",
        "hero.guests": "voyageurs",
        "hero.km": "km de pistes reliées aux 3 Vallées",
        "about.label": "Bienvenue",
        "about.title.a": "Un deux-pièces rénové au cœur de ",
        "about.title.b": "Méribel-Mottaret",
        "about.title.c": ", à 100 mètres des pistes et du ",
        "about.title.d": "front de neige",
        "about.title.e": ".",
        "about.p": "Profitez d'un logement de 30 m² élégant et central, dans une résidence calme. Méribel-Mottaret, à 1750 m d'altitude, se trouve au cœur des 3 Vallées : à une remontée de Courchevel, une remontée des Menuires et deux remontées de Val Thorens. Le lac de Tuéda est à 1,5 km, et la navette gratuite pour Méribel Centre (8 minutes) part au pied de la résidence.",
        "about.cta": "Voir l'appartement",
        "stat.alt": "mètres d'altitude", "stat.km": "km de pistes", "stat.dist": "mètres des pistes", "stat.surface": "m² · 2 pièces",
        "pic.sejour": "Le séjour", "pic.sejour.d": "Pièce à vivre lumineuse, ouverte sur le balcon.",
        "pic.chambre": "La chambre", "pic.chambre.d": "Lit double 140 × 190, cadre traditionnel et cosy.",
        "pic.balcon": "Le balcon", "pic.balcon.d": "Vue sur les montagnes et le centre de Mottaret.",
        "explore.label": "Explorer",
        "explore.title": "Tout votre séjour, en un geste",
        "explore.sub": "Choisissez un thème ou faites glisser le carrousel. Touchez la carte centrale pour entrer dans le thème.",
        "explore.home": "Accueil",
        "explore.back": "Retour",
        "explore.open": "Entrer",
        "explore.photos": "Voir les photos",
        "explore.link": "Ouvrir",
        "explore.prev": "Précédent", "explore.next": "Suivant",
        "video.label": "Méribel en images",
        "video.title": "Méribel, cœur des 3 Vallées",
        "video.sub": "La vidéo officielle de la station. Touchez pour la regarder en grand, avec le son.",
        "video.play": "Regarder avec le son",
        "video.close": "Fermer la vidéo",
        "reels.label": "Instants",
        "reels.title": "La station en vidéos courtes",
        "reels.sub": "Lancez chaque vidéo directement ici, sans quitter le site.",
        "agenda.label": "En ce moment",
        "agenda.title": "Ce qui se passe à Méribel",
        "agenda.events.t": "Agenda des événements",
        "agenda.events.d": "Concerts, animations, fêtes de station : tout le programme officiel, mis à jour en continu.",
        "agenda.act.t": "Toutes les activités",
        "agenda.act.d": "Le guide officiel des activités de la saison, réservables en ligne.",
        "agenda.go": "Voir le programme",
        "info.label": "Sur place",
        "info.title": "Trouver le Grand Dou",
        "info.addr": "Adresse",
        "info.route": "Itinéraire",
        "info.app": "Appli navettes 3 Vallées",
        "info.ot": "Office de tourisme",
        "footer.tag": "Appartement Le Grand Dou A5, Méribel-Mottaret.",
        "footer.reg": "N° d'enregistrement 73015010764SB",
        "footer.credits": "Photos : Mountain Collection, Méribel Tourisme (meribel.net), Unsplash et photos personnelles.",
        "footer.note": "Informations indicatives. Horaires et tarifs susceptibles d'évoluer : référez-vous aux sites officiels.",
        "app.ios": "App Store", "app.android": "Google Play",
        "meta.walk": "à 100 m"
      },
      en: {
        "nav.stay": "The stay", "nav.explore": "Explore", "nav.videos": "Videos", "nav.agenda": "What's on", "nav.info": "Info",
        "season.winter": "Winter", "season.summer": "Summer",
        "hero.kicker": "Méribel-Mottaret · 1750 m",
        "hero.slogan": "In the heart of the world's largest ski area",
        "hero.lead": "A renovated apartment 100 metres from the slopes",
        "hero.small": "Slopes, snow front, restaurants, cinema and shops a short walk away. Balcony with mountain views.",
        "hero.cta": "Explore the stay",
        "hero.guests": "guests",
        "hero.km": "km of linked slopes in Les 3 Vallées",
        "about.label": "Welcome",
        "about.title.a": "A renovated two-room apartment in the heart of ",
        "about.title.b": "Méribel-Mottaret",
        "about.title.c": ", 100 metres from the slopes and the ",
        "about.title.d": "snow front",
        "about.title.e": ".",
        "about.p": "Enjoy an elegant, central 30 m² home in a quiet residence. Méribel-Mottaret, at 1750 m, sits at the heart of Les 3 Vallées: one lift from Courchevel, one lift from Les Menuires and two lifts from Val Thorens. Lake Tuéda is 1.5 km away, and the free shuttle to Méribel Centre (8 minutes) stops right outside the residence.",
        "about.cta": "See the apartment",
        "stat.alt": "metres altitude", "stat.km": "km of slopes", "stat.dist": "metres from the slopes", "stat.surface": "m² · 2 rooms",
        "pic.sejour": "Living room", "pic.sejour.d": "Bright living space opening onto the balcony.",
        "pic.chambre": "Bedroom", "pic.chambre.d": "Double bed 140 × 190, traditional and cosy.",
        "pic.balcon": "Balcony", "pic.balcon.d": "Views over the mountains and Mottaret centre.",
        "explore.label": "Explore",
        "explore.title": "Your whole stay, at a glance",
        "explore.sub": "Pick a topic or swipe the carousel. Tap the centre card to step inside.",
        "explore.home": "Home",
        "explore.back": "Back",
        "explore.open": "Open",
        "explore.photos": "See photos",
        "explore.link": "Open",
        "explore.prev": "Previous", "explore.next": "Next",
        "video.label": "Méribel on screen",
        "video.title": "Méribel, heart of Les 3 Vallées",
        "video.sub": "The resort's official film. Tap to watch it full size, with sound.",
        "video.play": "Watch with sound",
        "video.close": "Close video",
        "reels.label": "Moments",
        "reels.title": "The resort in short videos",
        "reels.sub": "Play each video right here, without leaving the site.",
        "agenda.label": "Right now",
        "agenda.title": "What's on in Méribel",
        "agenda.events.t": "Events calendar",
        "agenda.events.d": "Concerts, entertainment, resort festivals: the full official programme, always up to date.",
        "agenda.act.t": "All activities",
        "agenda.act.d": "The official guide to this season's activities, bookable online.",
        "agenda.go": "See the programme",
        "info.label": "On site",
        "info.title": "Finding Le Grand Dou",
        "info.addr": "Address",
        "info.route": "Directions",
        "info.app": "3 Vallées shuttle app",
        "info.ot": "Tourist office",
        "footer.tag": "Le Grand Dou A5 apartment, Méribel-Mottaret.",
        "footer.reg": "Registration no. 73015010764SB",
        "footer.credits": "Photos: Mountain Collection, Méribel Tourisme (meribel.net), Unsplash and personal photos.",
        "footer.note": "Indicative information. Times and prices may change: please check the official websites.",
        "app.ios": "App Store", "app.android": "Google Play",
        "meta.walk": "100 m away"
      }
    },

    /* ---------- Arbre des carrousels ----------
       Un noeud peut avoir : children (sous-carrousel), gallery (photos),
       href (lien externe ouvert au clic), season ("winter" | "summer"),
       img peut etre une chaine ou { winter, summer }.            */
    explore: [
      {
        id: "logement", img: "sejour-1",
        pill: T("Le logement", "The apartment"),
        title: T("Le logement", "The apartment"),
        text: T("Appartement de 2 pièces rénové, 30 m², jusqu'à 5 voyageurs. Résidence calme avec ascenseur, à 100 m des pistes et des commerces.",
                "Renovated two-room apartment, 30 m², up to 5 guests. Quiet residence with a lift, 100 m from the slopes and shops."),
        children: [
          { id: "sejour", img: "sejour-1", gallery: ["sejour-1", "sejour-5", "sejour-2", "sejour-3", "sejour-4", "table-hiver"],
            pill: T("Séjour", "Living room"), title: T("Le séjour", "Living room"),
            text: T("Grande pièce à vivre avec cuisine ouverte, table à manger et canapé-lit convertible 140 × 200 cm. Ouverture directe sur le balcon.",
                    "Large living space with open kitchen, dining table and a 140 × 200 cm sofa bed. Opens straight onto the balcony.") },
          { id: "cuisine", img: "cuisine-1", gallery: ["cuisine-1", "cuisine-2", "cuisine-3", "cuisine-4"],
            pill: T("Cuisine", "Kitchen"), title: T("La cuisine", "Kitchen"),
            text: T("Cuisine équipée : plaque vitrocéramique, hotte, four, micro-ondes, lave-vaisselle, congélateur, machine Nespresso avec mousseur à lait, bouilloire et grille-pain.",
                    "Fitted kitchen: ceramic hob, extractor hood, oven, microwave, dishwasher, freezer, Nespresso machine with milk frother, kettle and toaster.") },
          { id: "chambre", img: "chambre-2", gallery: ["chambre-2", "chambre-1"],
            pill: T("Chambre", "Bedroom"), title: T("La chambre", "Bedroom"),
            text: T("Chambre principale avec lit double 140 × 190 cm, cadre traditionnel et cosy. Lits faits à votre arrivée.",
                    "Main bedroom with a 140 × 190 cm double bed, traditional and cosy. Beds made up for your arrival.") },
          { id: "cabine", img: "cabine-1", gallery: ["cabine-1", "cabine-2"],
            pill: T("Coin montagne", "Bunk nook"), title: T("Le coin montagne", "The bunk nook"),
            text: T("Lits superposés sécurisés pour enfants : 2 lits simples 90 × 190 cm.",
                    "Secure bunk beds for children: 2 single beds 90 × 190 cm.") },
          { id: "sdb", img: "sdb-1", gallery: ["sdb-1", "sdb-2"],
            pill: T("Salle d'eau", "Shower room"), title: T("La salle d'eau", "Shower room"),
            text: T("Douche massante et vasque en verre. WC indépendant. Kit de bain Nuxe Rêve de Miel offert : shampoing, après-shampoing et gel douche.",
                    "Massage shower and glass basin. Separate toilet. Complimentary Nuxe Rêve de Miel bath kit: shampoo, conditioner and shower gel.") },
          { id: "entree", img: "entree-1", gallery: ["entree-1", "entree-2", "couloir-1"],
            pill: T("Entrée", "Hallway"), title: T("Entrée et rangements", "Hallway and storage"),
            text: T("Entrée avec rangements en bois. Casier à skis privé dans l'immeuble.",
                    "Entrance with wooden storage. Private ski locker in the building.") },
          { id: "balcon", img: "balcon-1", gallery: ["balcon-1"],
            pill: T("Balcon", "Balcony"), title: T("Le balcon", "Balcony"),
            text: T("Balcon avec vue sur les montagnes et le centre de Mottaret, table d'extérieur et 4 assises.",
                    "Balcony overlooking the mountains and Mottaret centre, with an outdoor table and 4 seats.") },
          { id: "residence", img: { winter: "residence-neige-2", summer: "residence-ete" },
            gallery: { winter: ["residence-neige-2", "residence-neige-1", "hero-hiver", "residence-facade"], summer: ["hero-ete", "residence-ete", "residence-facade"] },
            pill: T("Résidence", "Residence"), title: T("La résidence Le Grand Dou", "Le Grand Dou residence"),
            text: T("Résidence calme avec ascenseur, à l'entrée de Mottaret. Stationnement gratuit au pied de la résidence et navette gratuite pour Méribel Centre devant la porte.",
                    "Quiet residence with a lift, at the entrance to Mottaret. Free parking outside and a free shuttle to Méribel Centre right at the door.") },
          { id: "plan", img: "plan", gallery: ["plan"],
            pill: T("Plan", "Floor plan"), title: T("Le plan", "Floor plan"),
            text: T("Séjour de 15,2 m², chambre de 6,6 m², entrée et coin montagne de 5,3 m², salle d'eau de 2,2 m², balcon de 6,6 m².", "15.2 m² living room, 6.6 m² bedroom, 5.3 m² hallway with bunk nook, 2.2 m² shower room, 6.6 m² balcony.") }
        ]
      },
      {
        id: "equipements", img: "cuisine-2",
        pill: T("Équipements", "Amenities"), title: T("Équipements", "Amenities"),
        text: T("Tout est prévu pour un séjour sans souci, du linge de maison aux soirées raclette.", "Everything you need for an easy stay, from linen to raclette evenings."),
        children: [
          { id: "eq-cuisine", img: "cuisine-3", pill: T("Cuisine", "Kitchen"), title: T("Cuisine et café", "Kitchen and coffee"),
            list: T(["Plaque vitrocéramique et hotte", "Four et micro-ondes", "Lave-vaisselle", "Congélateur", "Cafetière Nespresso et mousseur à lait", "Bouilloire électrique et grille-pain", "Verres à vin et flûtes à champagne"],
                    ["Ceramic hob and extractor hood", "Oven and microwave", "Dishwasher", "Freezer", "Nespresso machine and milk frother", "Electric kettle and toaster", "Wine glasses and champagne flutes"]) },
          { id: "eq-montagne", img: "table-hiver", pill: T("Soirées montagne", "Mountain evenings"), title: T("Soirées montagne", "Mountain evenings"),
            list: T(["Appareil à raclette", "Pierrade", "Appareil à fondue", "Crêpière : crêpes à l'unité ou multi-crêpes party"],
                    ["Raclette grill", "Stone grill (pierrade)", "Fondue set", "Crêpe maker: single crêpes or a multi-crêpe party"]) },
          { id: "eq-linge", img: "sdb-1", pill: T("Linge et bain", "Linen and bath"), title: T("Linge et salle de bain", "Linen and bathroom"),
            list: T(["Lits faits à l'arrivée", "Draps, linge de maison et serviettes inclus", "Kit Nuxe Rêve de Miel : shampoing, après-shampoing, gel douche", "Douche massante, WC indépendant", "Kit d'entretien", "Équipements de puériculture à la demande"],
                    ["Beds made up on arrival", "Sheets, household linen and towels included", "Nuxe Rêve de Miel kit: shampoo, conditioner, shower gel", "Massage shower, separate toilet", "Cleaning kit", "Baby equipment on request"]) },
          { id: "eq-confort", img: "sejour-3", pill: T("Confort", "Comfort"), title: T("Confort et multimédia", "Comfort and media"),
            list: T(["Wi-Fi", "Télévision", "Ascenseur", "Trousse de premier secours", "Ménage de fin de séjour inclus"],
                    ["Wi-Fi", "Television", "Lift", "First aid kit", "End-of-stay cleaning included"]) },
          { id: "eq-dehors", img: "balcon-1", pill: T("Extérieur", "Outdoors"), title: T("Extérieur et accès", "Outdoors and access"),
            list: T(["Balcon avec vue montagne, table et 4 assises", "Casier à skis privé dans l'immeuble", "Stationnement gratuit au pied de la résidence", "Navette gratuite pour Méribel Centre au pied de la résidence", "Accès au lac de Tuéda par un sentier (1,5 km)"],
                    ["Balcony with mountain view, table and 4 seats", "Private ski locker in the building", "Free parking outside the residence", "Free shuttle to Méribel Centre outside the residence", "Path to Lake Tuéda (1.5 km)"]) }
        ]
      },
      {
        id: "activites", img: { winter: "act-ski-alpin", summer: "act-rando" },
        pill: T("Activités", "Activities"), title: T("Activités", "Activities"),
        text: T("Touchez une activité pour ouvrir sa page officielle sur meribel.net, avec les prestataires et les réservations.",
                "Tap an activity to open its official page on meribel.net, with providers and bookings."),
        children: [
          { id: "a-ski", season: "winter", img: "act-ski-alpin", pill: T("Ski alpin", "Alpine skiing"), title: T("Ski alpin", "Alpine skiing"), href: MB + "activites-hiver/activites-ski/ski-alpin/", text: T("Départ skis aux pieds depuis Mottaret vers les 600 km des 3 Vallées.", "Ski straight from Mottaret onto the 600 km of Les 3 Vallées.") },
          { id: "a-snow", season: "winter", img: "act-snowboard", pill: T("Snowboard", "Snowboarding"), title: T("Snowboard", "Snowboarding"), href: MB + "activites-hiver/activites-ski/snowboard/" },
          { id: "a-fond", season: "winter", img: "act-ski-fond", pill: T("Ski de fond", "Cross-country"), title: T("Ski de fond", "Cross-country skiing"), href: MB + "activites-hiver/activites-ski/ski-nordique-ski-de-fond/", text: T("Pistes nordiques au cœur de la réserve naturelle de Tuéda.", "Nordic trails in the heart of the Tuéda nature reserve.") },
          { id: "a-rando-ski", season: "winter", img: "act-ski-rando", pill: T("Ski de randonnée", "Ski touring"), title: T("Ski de randonnée", "Ski touring"), href: MB + "activites-hiver/activites-ski/ski-de-randonnee/" },
          { id: "a-hp", season: "winter", img: "act-hors-piste", pill: T("Hors-piste", "Off-piste"), title: T("Ski hors-piste", "Off-piste skiing"), href: MB + "activites-hiver/activites-ski/ski-hors-pistes/" },
          { id: "a-luge", season: "winter", img: "act-luge", pill: T("Luge", "Sledging"), title: T("Luge", "Sledging"), href: MB + "activites-hiver/autres-activites-hiver/luges/" },
          { id: "a-raq", season: "winter", img: "act-raquettes", pill: T("Raquettes", "Snowshoeing"), title: T("Raquettes à neige", "Snowshoeing"), href: MB + "activites-hiver/autres-activites-hiver/raquette-a-neige/" },
          { id: "a-sentier", season: "winter", img: "act-sentier-hiver", pill: T("Sentiers d'hiver", "Winter trails"), title: T("Sentiers piétons d'hiver", "Winter walking trails"), href: MB + "activites-hiver/sentier-hiver/" },
          { id: "a-para-h", season: "winter", img: "act-parapente", pill: T("Parapente", "Paragliding"), title: T("Parapente", "Paragliding"), href: MB + "activites-hiver/autres-activites-hiver/parapente-et-ecole/" },
          { id: "a-fam-h", season: "winter", img: "act-famille-hiver", pill: T("En famille", "Family"), title: T("Activités en famille", "Family activities"), href: MB + "activites-hiver/activites-hiver-en-famille/" },
          { id: "a-parc", season: "winter", img: "act-parc-olympique", pill: T("Parc Olympique", "Olympic Park"), title: T("Parc Olympique : piscine, patinoire, bowling", "Olympic Park: pool, ice rink, bowling"), href: MB + "activites-en-interieur/parc-olympique/" },
          { id: "a-be-h", season: "winter", img: "act-bien-etre", pill: T("Bien-être", "Wellness"), title: T("Bien-être et spa", "Wellness and spa"), href: MB + "bien-etre/" },

          { id: "a-rando", season: "summer", img: "act-rando", pill: T("Randonnée", "Hiking"), title: T("Randonnée", "Hiking"), href: MB + "activites-ete/randonnees/", text: T("Le lac de Tuéda et la Vanoise depuis la porte de la résidence.", "Lake Tuéda and the Vanoise from the residence door.") },
          { id: "a-vtt", season: "summer", img: "act-vtt", pill: T("VTT", "Mountain biking"), title: T("VTT et vélo électrique", "Mountain and e-biking"), href: MB + "activites-ete/vtt-velo/" },
          { id: "a-route", season: "summer", img: "act-velo-route", pill: T("Vélo de route", "Road cycling"), title: T("Vélo de route", "Road cycling"), href: MB + "activites-ete/vtt-velo/velo-de-route/", text: T("Le col de la Loze, mythique ascension du Tour de France.", "The Col de la Loze, a legendary Tour de France climb.") },
          { id: "a-trail", season: "summer", img: "act-trail", pill: T("Trail", "Trail running"), title: T("Trail", "Trail running"), href: MB + "activites-ete/randonnees/trail/" },
          { id: "a-via", season: "summer", img: "act-via-ferrata", pill: T("Via ferrata", "Via ferrata"), title: T("Via ferrata", "Via ferrata"), href: MB + "activites-ete/randonnees/via-ferrata/" },
          { id: "a-esc", season: "summer", img: "act-escalade", pill: T("Escalade", "Climbing"), title: T("Escalade", "Climbing"), href: MB + "activites-ete/autres-activites-ete/escalade/" },
          { id: "a-eau", season: "summer", img: "act-eaux-vives", pill: T("Eaux vives", "White water"), title: T("Rafting et eaux vives", "Rafting and white water"), href: MB + "activites-ete/autres-activites-ete/eaux-vives/" },
          { id: "a-para-e", season: "summer", img: "act-parapente", pill: T("Parapente", "Paragliding"), title: T("Parapente", "Paragliding"), href: MB + "activites-ete/autres-activites-ete/parapente/" },
          { id: "a-peche", season: "summer", img: "act-peche", pill: T("Pêche", "Fishing"), title: T("Pêche au lac de Tuéda", "Fishing at Lake Tuéda"), href: MB + "activites-ete/autres-activites-ete/peche/" },
          { id: "a-golf", season: "summer", img: "act-golf", pill: T("Golf", "Golf"), title: T("Golf de Méribel", "Méribel golf course"), href: MB + "activites-ete/golf/" },
          { id: "a-tennis", season: "summer", img: "act-tennis", pill: T("Tennis", "Tennis"), title: T("Tennis", "Tennis"), href: MB + "activites-ete/autres-activites-ete/tennis/" },
          { id: "a-fam-e", season: "summer", img: "act-famille-ete", pill: T("En famille", "Family"), title: T("En famille", "Family fun"), href: MB + "activites-ete/en-famille-en-ete/" },
          { id: "a-rm-e", season: "summer", img: "act-remontees-ete", pill: T("Remontées d'été", "Summer lifts"), title: T("Remontées piétons et VTT", "Lifts for walkers and bikes"), href: MB + "station-ete/remontees-mecaniques-ete/" }
        ]
      },
      {
        id: "domaine", img: { winter: "domaine", summer: "act-col-loze" },
        pill: T("Pistes et remontées", "Slopes and lifts"), title: T("Pistes et remontées", "Slopes and lifts"),
        text: T("Les horaires et l'ouverture changent chaque semaine : on vous renvoie toujours vers les pages officielles, à jour en temps réel.",
                "Opening and times change every week, so we always link to the official pages, updated in real time."),
        children: [
          { id: "d-plan", season: "winter", img: "domaine", pill: T("Plan des pistes", "Piste map"), title: T("Plan des pistes", "Piste map"), href: MB + "informations-pratiques/ouverture-plan-pistes-3-vallees/", text: T("Plan de Méribel et des 3 Vallées, avec l'ouverture des pistes.", "Map of Méribel and Les 3 Vallées, with piste opening.") },
          { id: "d-live", season: "winter", img: "act-ski-rando", pill: T("Ouverture et horaires", "Opening and times"), title: T("Pistes et remontées ouvertes", "Open slopes and lifts"), href: "https://www.les3vallees.com/fr/live/ouverture-des-pistes-et-remontees", text: T("État des remontées en direct, heures de première et dernière montée.", "Live lift status, first and last lift times.") },
          { id: "d-forfait", season: "winter", img: "act-ski-alpin", pill: T("Forfaits", "Lift passes"), title: T("Forfaits de ski", "Lift passes"), href: MB + "forfaits-de-ski-meribel-et-3-vallees/", meta: T("Borne de retrait à 100 m", "Collection kiosk 100 m away"),
            links: [{ label: T("Borne de retrait (front de neige)", "Collection kiosk (snow front)"), href: "https://maps.app.goo.gl/EHit3vTE8M77goBN6", icon: "pin" }] },
          { id: "d-esf", season: "winter", img: "act-famille-hiver", pill: T("ESF", "Ski school"), title: T("ESF Méribel-Mottaret", "ESF ski school Méribel-Mottaret"), href: "https://maps.app.goo.gl/eg7DnQ1FUNMcmo6k7", meta: T("à 100 m", "100 m away"),
            links: [{ label: T("Réserver des cours (meribel.net)", "Book lessons (meribel.net)"), href: MB + "reservez-des-cours-de-ski-et-snowboard/", icon: "link" }] },
          { id: "d-loc", season: "winter", img: "act-snowboard", pill: T("Location de ski", "Ski hire"), title: T("Location de ski", "Ski hire"), href: "https://maps.app.goo.gl/brZNXj9Gx6e6rqgX9", meta: T("Precision Ski Mottaret, à 100 m", "Precision Ski Mottaret, 100 m away"),
            links: [{ label: T("Tous les magasins de sport", "All sports shops"), href: MB + "activites-hiver/magasins-de-sport/", icon: "link" }] },
          { id: "d-meteo", img: "sommets-nuit", pill: T("Météo et webcams", "Weather and webcams"), title: T("Météo et webcams", "Weather and webcams"), href: "https://www.les3vallees.com/fr/live/meteo",
            links: [{ label: T("Webcams", "Webcams"), href: "https://www.les3vallees.com/fr/live/webcams", icon: "link" }] },
          { id: "d-rm-e", season: "summer", img: "act-remontees-ete", pill: T("Remontées d'été", "Summer lifts"), title: T("Remontées d'été", "Summer lifts"), href: MB + "station-ete/remontees-mecaniques-ete/", text: T("Remontées ouvertes aux piétons et aux VTT, dates et horaires.", "Lifts open to walkers and bikes, dates and times.") },
          { id: "d-plan-e", season: "summer", img: "act-vtt", pill: T("Plans VTT et piétons", "Bike and walking maps"), title: T("Plans VTT et piétons", "Bike and walking maps"), href: "https://www.les3vallees.com/fr/guide/plans-vtt-pieton-3-vallees-ete" },
          { id: "d-sentiers", season: "summer", img: "lac-tueda-ete", pill: T("Sentiers ouverts", "Open trails"), title: T("Ouverture des sentiers", "Trail opening"), href: MB + "informations-pratiques/ouverture-sentiers-pietons/" },
          { id: "d-loc-e", season: "summer", img: "act-velo-route", pill: T("Location de vélos", "Bike hire"), title: T("Location de vélos", "Bike hire"), href: MB + "activites-ete/autres-activites-ete/magasins-de-sport-et-location-de-velo/" }
        ]
      },
      {
        id: "restos", img: "resto",
        pill: T("Restos et commerces", "Food and shops"), title: T("Restos et commerces", "Food and shops"),
        text: T("Nos adresses à Méribel-Mottaret, toutes à environ 100 m de l'appartement.", "Our favourite places in Méribel-Mottaret, all about 100 m from the apartment."),
        children: [
          { id: "r-farto", img: "resto", pill: T("Farto", "Farto"), title: T("Farto", "Farto"), meta: T("à 100 m", "100 m away"), href: "https://maps.app.goo.gl/Dq2gtV94wCVXrwPX7" },
          { id: "r-crep", img: "table-hiver", pill: T("La Vieille Crêperie", "La Vieille Crêperie"), title: T("La Vieille Crêperie", "La Vieille Crêperie"), meta: T("à 100 m", "100 m away"), href: "https://maps.app.goo.gl/8E81eCibExwvvzM67" },
          { id: "r-rambler", img: "agenda-ete", pill: T("Le Rambler", "Le Rambler"), title: T("Le Rambler", "Le Rambler"), meta: T("à 100 m", "100 m away"), href: "https://maps.app.goo.gl/AML2C2gvAKKbKYuk6", text: T("Bar d'ambiance avec des concerts régulièrement, presque toutes les semaines.", "Lively bar with live music regularly, almost every week.") },
          { id: "r-pain", img: "sv-boulangerie", pill: T("Boulangerie", "Bakery"), title: T("Le Pain des Alpages", "Le Pain des Alpages"), meta: T("Boulangerie-pâtisserie du centre commercial, à 100 m", "Bakery in the shopping centre, 100 m away"), href: "https://maps.app.goo.gl/J5VQ2Ntb6viibyq19" },
          { id: "r-sherpa", img: "sv-supermarche", pill: T("Sherpa", "Sherpa"), title: T("Sherpa Supermarché", "Sherpa supermarket"), meta: T("à 100 m", "100 m away"), href: "https://maps.app.goo.gl/KTXa8bvssBpqYb9r7" },
          { id: "r-cine", img: "village-nuit", pill: T("Cinéma", "Cinema"), title: T("Cinéma du Mottaret", "Mottaret cinema"), meta: T("à 100 m", "100 m away"), href: "https://maps.app.goo.gl/b7DGFeA6iG9D2D3W6" },
          { id: "r-ski", season: "winter", img: "act-snowboard", pill: T("Precision Ski", "Precision Ski"), title: T("Precision Ski Mottaret", "Precision Ski Mottaret"), meta: T("Location de ski, à 100 m", "Ski hire, 100 m away"), href: "https://maps.app.goo.gl/brZNXj9Gx6e6rqgX9" },
          { id: "r-all", img: "apres-ski", pill: T("Toutes les tables", "All restaurants"), title: T("Restaurants de Méribel", "Méribel restaurants"), href: MB + "restaurants/", text: T("Le guide officiel des restaurants de la vallée.", "The official guide to the valley's restaurants.") }
        ]
      },
      {
        id: "agenda", img: { winter: "agenda-hiver", summer: "agenda-ete" },
        pill: T("Agenda", "What's on"), title: T("Agenda des événements", "Events calendar"),
        text: T("Le programme change tout le temps : retrouvez tous les événements du moment sur le site officiel.", "The programme changes constantly: find every current event on the official site."),
        children: [
          { id: "ag-all", img: { winter: "agenda-hiver", summer: "agenda-ete" }, pill: T("Tous les événements", "All events"), title: T("Agenda des événements", "Events calendar"), href: MB + "agenda-des-evenements-meribel-savoie/" },
          { id: "ag-rambler", img: "agenda-ete", pill: T("Concerts au Rambler", "Gigs at Le Rambler"), title: T("Concerts au Rambler", "Live music at Le Rambler"), href: "https://maps.app.goo.gl/AML2C2gvAKKbKYuk6", meta: T("à 100 m", "100 m away") },
          { id: "ag-apres", season: "winter", img: "apres-ski", pill: T("Après-ski", "Après-ski"), title: T("Après-ski", "Après-ski"), href: MB + "apres-ski/" },
          { id: "ag-sites", season: "summer", img: "lac-tueda-ete-2", pill: T("Sites à découvrir", "Places to discover"), title: T("Sites naturels à découvrir", "Natural sites to discover"), href: MB + "les-sites-a-decouvrir/" }
        ]
      },
      {
        id: "venir", img: "act-col-loze",
        pill: T("Venir", "Getting here"), title: T("Venir et repartir", "Getting here and back"),
        text: T("Chaque lien est pré-rempli : Méribel-Mottaret en destination pour venir, en départ pour repartir.", "Every link is pre-filled: Méribel-Mottaret as the destination to come, as the departure to leave."),
        children: [
          { id: "v-voiture", img: "act-col-loze", pill: T("Voiture", "Car"), title: T("En voiture", "By car"),
            text: T("Autoroute jusqu'à Albertville, puis Moûtiers et la route de Méribel. Équipements hiver obligatoires en Savoie en saison. Stationnement gratuit au pied de la résidence.",
                    "Motorway to Albertville, then Moûtiers and the Méribel road. Winter equipment is compulsory in Savoie during the season. Free parking outside the residence."),
            links: [
              { label: T("Itinéraire pour venir (Google Maps)", "Directions here (Google Maps)"), href: gmTo("driving"), icon: "to" },
              { label: T("Itinéraire pour repartir", "Directions back"), href: gmFrom("driving"), icon: "from" },
              { label: T("Itinéraire Waze", "Waze directions"), href: "https://waze.com/ul?q=" + D + "&navigate=yes", icon: "to" },
              { label: T("État des routes (Bison Futé)", "Road conditions (Bison Futé)"), href: "https://www.bison-fute.gouv.fr/", icon: "link" }
            ] },
          { id: "v-train", img: "tr-train", pill: T("Train", "Train"), title: T("En train", "By train"),
            text: T("Gare de Moûtiers-Salins-Brides-les-Bains, puis bus Altibus ou taxi jusqu'à Mottaret.", "Moûtiers-Salins-Brides-les-Bains station, then an Altibus coach or a taxi up to Mottaret."),
            links: [
              { label: T("SNCF Connect (gare : Moûtiers)", "SNCF Connect (station: Moûtiers)"), href: "https://www.sncf-connect.com/", icon: "link" },
              { label: T("Trajet en transports pour venir", "Public transport route here"), href: gmTo("transit"), icon: "to" },
              { label: T("Trajet en transports pour repartir", "Public transport route back"), href: gmFrom("transit"), icon: "from" },
              { label: T("Navettes Moûtiers - Méribel (Altibus)", "Moûtiers - Méribel coaches (Altibus)"), href: "https://www.altibus.com/je-voyage-en-train-pour-partir-au-ski/moutiers/", icon: "link" }
            ] },
          { id: "v-avion", img: "tr-avion", pill: T("Avion", "Plane"), title: T("En avion", "By plane"),
            text: T("Aéroports les plus proches : Chambéry, Genève, Lyon Saint-Exupéry et Grenoble. Navettes partagées ou transferts privés jusqu'à la station.",
                    "Nearest airports: Chambéry, Geneva, Lyon Saint-Exupéry and Grenoble. Shared shuttles or private transfers up to the resort."),
            links: [
              { label: T("Genève → Le Grand Dou", "Geneva → Le Grand Dou"), href: gmFromTo("Aéroport de Genève"), icon: "to" },
              { label: T("Lyon Saint-Exupéry → Le Grand Dou", "Lyon Saint-Exupéry → Le Grand Dou"), href: gmFromTo("Aéroport Lyon Saint-Exupéry"), icon: "to" },
              { label: T("Chambéry → Le Grand Dou", "Chambéry → Le Grand Dou"), href: gmFromTo("Aéroport Chambéry Savoie Mont Blanc"), icon: "to" },
              { label: T("Navettes aéroport (Altibus)", "Airport coaches (Altibus)"), href: "https://www.altibus.com/je-voyage-en-avion-pour-partir-au-ski/", icon: "link" },
              { label: T("Navettes aéroport (Ben's Bus)", "Airport shuttles (Ben's Bus)"), href: "https://www.bensbus.co.uk/fr/mottaret-navette-aeroport/", icon: "link" }
            ] },
          { id: "v-bus", img: "tr-bus", pill: T("Bus", "Coach"), title: T("En bus", "By coach"),
            text: T("Les cars Altibus relient Moûtiers et les aéroports à Méribel et Mottaret.", "Altibus coaches link Moûtiers and the airports to Méribel and Mottaret."),
            links: [
              { label: T("Horaires Moûtiers - Méribel (PDF)", "Moûtiers - Méribel timetable (PDF)"), href: "https://www.altibus.com/wp-content/uploads/2021/11/Navettes-Moutiers-Meribel.pdf", icon: "link" },
              { label: T("Altibus depuis la gare", "Altibus from the station"), href: "https://www.altibus.com/je-voyage-en-train-pour-partir-au-ski/moutiers/", icon: "link" },
              { label: T("Trajet en car pour venir", "Coach route here"), href: gmTo("transit"), icon: "to" }
            ] },
          { id: "v-covoit", img: "vallee-ete", pill: T("Covoiturage", "Car sharing"), title: T("En covoiturage", "Car sharing"),
            text: T("BlaBlaCar, déjà réglé sur Méribel-Mottaret : il ne reste qu'à choisir votre ville et la date.", "BlaBlaCar, already set to Méribel-Mottaret: just pick your city and date."),
            links: [
              { label: T("Trouver un trajet pour venir", "Find a ride here"), href: "https://www.blablacar.fr/search?tn=" + encodeURIComponent("Méribel-Mottaret") + "&seats=1", icon: "to" },
              { label: T("Trouver un trajet pour repartir", "Find a ride back"), href: "https://www.blablacar.fr/search?fn=" + encodeURIComponent("Méribel-Mottaret") + "&seats=1", icon: "from" }
            ] },
          { id: "v-taxi", img: "village-nuit", pill: T("Taxi", "Taxi"), title: T("Taxi et transfert privé", "Taxi and private transfer"),
            text: T("Les VTC sont rares en station : préférez les taxis et compagnies de transfert locales. Réservez le retour dès l'arrivée, surtout le samedi.",
                    "Ride-hailing is rare in the resort: use local taxis and transfer companies. Book your return on arrival, especially for Saturdays."),
            links: [
              { label: T("Taxis et transports (liste officielle)", "Taxis and transport (official list)"), href: MB + "informations-pratiques/services-administratifs-services-de-sante/taxis-transports/", icon: "link" },
              { label: T("Tous les accès (meribel.net)", "All access options (meribel.net)"), href: MB + "informations-pratiques/se-rendre-a-meribel/", icon: "link" }
            ] }
        ]
      },
      {
        id: "navettes", img: "residence-facade", action: "app",
        pill: T("Navettes", "Shuttles"), title: T("Navettes gratuites Méribus", "Free Méribus shuttles"),
        text: T("La navette gratuite pour Méribel Centre (8 minutes) s'arrête au pied de la résidence. Horaires en temps réel dans l'application officielle Les 3 Vallées.",
                "The free shuttle to Méribel Centre (8 minutes) stops outside the residence. Real-time times in the official Les 3 Vallées app."),
        links: [{ label: T("Infos navettes (meribel.net)", "Shuttle info (meribel.net)"), href: MB + "informations-pratiques/navettes-meribus/", icon: "link" }]
      },
      {
        id: "contacts", img: "sv-medecin",
        pill: T("Contacts utiles", "Useful contacts"), title: T("Contacts utiles", "Useful contacts"),
        text: T("Santé, conciergerie et office de tourisme, au plus près de l'appartement.", "Health, concierge and tourist office, as close as possible to the apartment."),
        children: [
          { id: "c-concierge", img: "sejour-4", pill: T("Conciergerie", "Concierge"), title: T("Conciergerie Mountain Collection", "Mountain Collection concierge"),
            text: T("351 route du Centre, Galerie des Cimes, 73550 Méribel Centre. Transferts, location de matériel, forfaits, cours de ski, massage ou chef à domicile, sur réservation.",
                    "351 route du Centre, Galerie des Cimes, 73550 Méribel Centre. Transfers, equipment hire, lift passes, ski lessons, in-home massage or private chef, on request."),
            links: [{ label: T("Appeler : +33 4 79 04 04 00", "Call: +33 4 79 04 04 00"), href: "tel:+33479040400", icon: "phone" },
                    { label: T("Itinéraire", "Directions"), href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("351 Route du Centre, Galerie des Cimes, 73550 Méribel"), icon: "pin" }] },
          { id: "c-ot", img: "village-nuit", pill: T("Office de tourisme", "Tourist office"), title: T("Office de tourisme de Mottaret", "Mottaret tourist office"), meta: T("à 100 m", "100 m away"),
            links: [{ label: T("Appeler : 04 79 08 60 01", "Call: +33 4 79 08 60 01"), href: "tel:+33479086001", icon: "phone" },
                    { label: T("Itinéraire", "Directions"), href: "https://maps.app.goo.gl/3RYGhXmJHXqjmL2r8", icon: "pin" }] },
          { id: "c-med", img: "sv-medecin", pill: T("Centre médical", "Medical centre"), title: T("Centre médical du Mottaret", "Mottaret medical centre"), meta: T("à 100 m", "100 m away"),
            text: T("Centre commercial le Ruitor. Médecine générale et orthopédie, radiologie, ECG. En saison d'hiver, tous les jours de 9h30 à 13h30 et de 15h à 18h30.",
                    "Le Ruitor shopping centre. General practice and orthopaedics, X-ray, ECG. In winter, daily 9:30 to 13:30 and 15:00 to 18:30."),
            links: [{ label: T("Itinéraire", "Directions"), href: "https://maps.app.goo.gl/8bbjEPVqLvi1oSJH9", icon: "pin" },
                    { label: "centremedicalmottaret@orange.fr", href: "mailto:centremedicalmottaret@orange.fr", icon: "mail" }] },
          { id: "c-pharma", img: "sv-pharmacie", pill: T("Pharmacie", "Pharmacy"), title: T("Pharmacie du Mottaret", "Mottaret pharmacy"), meta: T("à 100 m", "100 m away"),
            text: T("Centre commercial du Ruitor. En saison d'hiver, tous les jours de 9h30 à 19h.", "Le Ruitor shopping centre. In winter, daily 9:30 to 19:00."),
            links: [{ label: T("Itinéraire", "Directions"), href: "https://maps.app.goo.gl/RR3kHtEDNPiRgY2e7", icon: "pin" },
                    { label: "pharmacie.mottaret@gmail.com", href: "mailto:pharmacie.mottaret@gmail.com", icon: "mail" }] },
          { id: "c-urg", img: "sommets-nuit", pill: T("Urgences", "Emergencies"), title: T("Numéros d'urgence", "Emergency numbers"),
            list: T(["112 : urgences européennes", "15 : SAMU, urgence médicale", "18 : pompiers", "17 : police et gendarmerie", "Sur les pistes : donnez le nom de la piste et le numéro de la balise la plus proche"],
                    ["112: European emergency number", "15: medical emergency (SAMU)", "18: fire brigade", "17: police", "On the slopes: give the piste name and the nearest marker number"]),
            links: [{ label: T("Appeler le 112", "Call 112"), href: "tel:112", icon: "phone" }] }
        ]
      },
      {
        id: "notices", img: "cuisine-3",
        pill: T("Notices", "How-to guides"), title: T("Notices des appareils", "Appliance guides"),
        text: T("Le mode d'emploi express de chaque appareil de l'appartement.", "Quick guides for every appliance in the apartment."),
        children: [
          { id: "n-nespresso", img: "cuisine-3", pill: T("Nespresso", "Nespresso"), title: T("Machine Nespresso et mousseur", "Nespresso machine and frother"),
            list: T(["Remplissez le réservoir d'eau fraîche.", "Allumez la machine et attendez que le voyant cesse de clignoter.", "Insérez une capsule, fermez, puis choisissez la taille de tasse.", "Mousseur : versez le lait jusqu'au repère, fermez et appuyez sur le bouton.", "Videz le bac à capsules après usage."],
                    ["Fill the tank with fresh water.", "Switch the machine on and wait until the light stops blinking.", "Insert a capsule, close, then choose the cup size.", "Frother: pour milk up to the mark, close the lid and press the button.", "Empty the capsule container after use."]) },
          { id: "n-four", img: "cuisine-1", pill: T("Four et micro-ondes", "Oven and microwave"), title: T("Four et micro-ondes", "Oven and microwave"),
            list: T(["Jamais d'objet métallique ni de papier aluminium au micro-ondes.", "Couvrez les plats pour éviter les projections.", "Utilisez des maniques : les parois et la porte du four chauffent.", "Laissez la porte entrouverte quelques minutes après usage pour évacuer l'humidité."],
                    ["Never put metal or foil in the microwave.", "Cover dishes to avoid splashes.", "Use oven gloves: the oven walls and door get hot.", "Leave the door ajar for a few minutes after use to let moisture out."]) },
          { id: "n-plaque", img: "cuisine-2", pill: T("Plaque", "Hob"), title: T("Plaque vitrocéramique et hotte", "Ceramic hob and hood"),
            list: T(["Utilisez des casseroles à fond plat et sec.", "La plaque reste chaude après extinction tant que le voyant est allumé.", "Allumez la hotte pendant la cuisson, surtout pour la raclette et la pierrade.", "Nettoyez à froid, sans éponge abrasive."],
                    ["Use flat, dry-bottomed pans.", "The hob stays hot after switching off while the indicator is lit.", "Run the hood while cooking, especially for raclette and stone grill.", "Clean when cold, without an abrasive sponge."]) },
          { id: "n-lv", img: "cuisine-4", pill: T("Lave-vaisselle", "Dishwasher"), title: T("Lave-vaisselle", "Dishwasher"),
            list: T(["Retirez les gros résidus, sans rincer.", "Une seule pastille par lavage, jamais de liquide vaisselle à main.", "Programme éco pour un lavage courant.", "Videz-le avant votre départ."],
                    ["Scrape off food, no need to rinse.", "One tablet per wash, never hand washing-up liquid.", "Eco programme for everyday loads.", "Empty it before you leave."]) },
          { id: "n-montagne", img: "table-hiver", pill: T("Raclette, fondue, crêpes", "Raclette, fondue, crêpes"), title: T("Appareils de soirée montagne", "Mountain evening appliances"),
            list: T(["Posez l'appareil sur une surface stable, loin du bord de la table.", "Raclette et pierrade : préchauffez une dizaine de minutes.", "Fondue : faites fondre le fromage sur la plaque, puis maintenez au chaud à feu doux.", "Crêpière : huilez légèrement à la première crêpe.", "Laissez refroidir complètement avant de nettoyer et de ranger."],
                    ["Set the appliance on a stable surface, away from the table edge.", "Raclette and stone grill: preheat for about ten minutes.", "Fondue: melt the cheese on the hob, then keep it warm on low heat.", "Crêpe maker: lightly oil before the first crêpe.", "Let everything cool completely before cleaning and storing."]) },
          { id: "n-tv", img: "sejour-2", pill: T("TV et Wi-Fi", "TV and Wi-Fi"), title: T("Télévision et Wi-Fi", "TV and Wi-Fi"),
            list: T(["Allumez la télévision avec la télécommande, puis choisissez la source.", "Pour votre sécurité, les identifiants Wi-Fi ne figurent pas sur ce site.", "En cas de coupure, débranchez la box 30 secondes puis rebranchez-la."],
                    ["Turn the TV on with the remote, then choose the source.", "For your security, Wi-Fi credentials are not published on this site.", "If the connection drops, unplug the router for 30 seconds, then plug it back in."]) }
        ]
      },
      {
        id: "pratique", img: "chambre-1",
        pill: T("Bon à savoir", "Good to know"), title: T("Bon à savoir", "Good to know"),
        text: T("Arrivée et départ autonomes. Lits faits à l'arrivée, ménage de fin de séjour inclus.", "Self check-in and check-out. Beds made up on arrival, end-of-stay cleaning included."),
        list: T(["Jusqu'à 5 voyageurs", "Animaux non admis", "Logement non-fumeur", "Heures de calme à respecter", "Pas de fêtes ni d'événements", "Caution : 1 000 €"],
                ["Up to 5 guests", "No pets", "Non-smoking apartment", "Please respect quiet hours", "No parties or events", "Security deposit: €1,000"])
      }
    ]
  };
})();
