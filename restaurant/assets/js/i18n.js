/* ── Nocturne Restaurant — i18n (EN + ES) ──────── */
const LANG_KEY = 'nocturne-lang';

const strings = {
  en: {
    /* Nav */
    nav_home: 'Home',
    nav_menu: 'Menu',
    nav_about: 'About',
    nav_reservations: 'Reservations',
    nav_gallery: 'Gallery',

    /* Home / Hero */
    hero_title: 'Where Every Bite Tells a <span>Story</span>',
    hero_sub: 'A refined dining experience crafted from locally sourced ingredients, seasonal menus, and an atmosphere that lingers long after dessert.',
    hero_btn_menu: 'Explore Menu',
    hero_btn_book: 'Book a Table',

    /* Home / Featured */
    featured_title: 'Chef\'s Highlights',
    featured_sub: 'Seasonal favourites handpicked by our executive chef',

    /* Featured dishes */
    dish1_name: 'Seared Scallops',
    dish1_desc: 'Pan-seared Hokkaido scallops with saffron beurre blanc, crispy capers, and micro greens.',
    dish2_name: 'Truffle Risotto',
    dish2_desc: 'Arborio rice slow-cooked with wild mushrooms, black truffle, aged parmesan, and truffle oil.',
    dish3_name: 'Dark Chocolate Fondant',
    dish3_desc: 'Warm molten chocolate cake with vanilla bean ice cream and raspberry coulis.',

    /* Menu page */
    menu_page_title: 'Our Menu',
    menu_page_sub: 'Thoughtfully composed dishes that celebrate flavour and seasonality.',
    menu_starters: 'Starters',
    menu_mains: 'Mains',
    menu_desserts: 'Desserts',
    menu_drinks: 'Drinks & Cocktails',

    /* Menu items — starters */
    m_s1: 'Soup of the Day',
    m_s1_desc: 'Chef\'s daily creation from seasonal vegetables and herbs.',
    m_s2: 'Beef Carpaccio',
    m_s2_desc: 'Thinly sliced beef tenderloin, rocket, shaved parmesan, truffle aioli.',
    m_s3: 'Burrata Salad',
    m_s3_desc: 'Creamy burrata with heirloom tomatoes, basil pesto, aged balsamic.',
    m_s4: 'Crispy Calamari',
    m_s4_desc: 'Lightly battered squid, lemon aioli, pickled peppers.',

    /* Menu items — mains */
    m_m1: 'Pan-Roasted Chicken',
    m_m1_desc: 'Free-range chicken breast, potato purée, charred broccolini, jus.',
    m_m2: 'Grilled Rib-Eye',
    m_m2_desc: '300g grass-fed rib-eye, truffle fries, peppercorn sauce.',
    m_m3: 'Pan-Seared Salmon',
    m_m3_desc: 'Atlantic salmon, lemon-dill beurre blanc, asparagus, baby potatoes.',
    m_m4: 'Wild Mushroom Pappardelle',
    m_m4_desc: 'House-made pasta, mixed wild mushrooms, cream, fresh herbs.',

    /* Menu items — desserts */
    m_d1: 'Tiramisu',
    m_d1_desc: 'Classic Italian layers of espresso-soaked ladyfingers and mascarpone.',
    m_d2: 'Crème Brûlée',
    m_d2_desc: 'Vanilla bean custard with caramelised sugar crust.',
    m_d3: 'Lemon Tart',
    m_d3_desc: 'Zesty lemon curd in a buttery shortcrust, toasted meringue topping.',

    /* Menu items — drinks */
    m_dr1: 'Nocturne Negroni',
    m_dr1_desc: 'Gin, Campari, sweet vermouth, orange bitters.',
    m_dr2: 'Smoked Old Fashioned',
    m_dr2_desc: 'Bourbon, smoked maple, aromatic bitters, cherrywood smoke.',
    m_dr3: 'Espresso Martini',
    m_dr3_desc: 'Vodka, fresh espresso, coffee liqueur, vanilla.',
    m_dr4: 'Selection of Wines',
    m_dr4_desc: 'Curated reds, whites, and sparkling — ask your server.',

    /* About page */
    about_page_title: 'Our Story',
    about_page_sub: 'Passion, tradition, and a love for bringing people together.',
    about_heading: 'Since 2012',
    about_p1: 'Nocturne began as a small neighbourhood bistro with a simple belief: great food brings people together. Over a decade later, that same philosophy guides every plate that leaves our kitchen.',
    about_p2: 'Our chef sources ingredients from local farms and fishermen, building relationships that guarantee freshness and sustainability. Every dish is a collaboration between the season\'s best and our team\'s creativity.',
    about_p3: 'We believe dining is more than eating — it\'s an experience. From the ambient lighting to the curated playlist, every detail is designed to make your evening unforgettable.',
    about_team: 'Meet the Team',

    chef1_name: 'Marco Velli',
    chef1_role: 'Executive Chef',
    chef2_name: 'Elena Ruiz',
    chef2_role: 'Head Pastry Chef',
    chef3_name: 'David Okonkwo',
    chef3_role: 'Sommelier',

    /* Reservations */
    res_page_title: 'Reservations',
    res_page_sub: 'Secure your table and let us take care of the rest.',
    res_form_title: 'Book a Table',
    res_name: 'Full Name',
    res_email: 'Email Address',
    res_phone: 'Phone Number',
    res_date: 'Date',
    res_time: 'Time',
    res_guests: 'Guests',
    res_notes: 'Special Requests',
    res_btn: 'Reserve Now',
    res_contact_title: 'Contact & Hours',

    res_address_label: 'Address',
    res_address: '47 Elara Lane, West End, London WC2E 7LB',
    res_phone_label: 'Phone',
    res_phone_val: '+44 20 7946 0821',
    res_email_label: 'Email',
    res_email_val: 'hello@nocturne-restaurant.com',

    hours_mon: 'Monday – Thursday',
    hours_fri: 'Friday – Saturday',
    hours_sun: 'Sunday',
    hours_mon_val: '12:00 – 15:00  ·  18:00 – 22:30',
    hours_fri_val: '12:00 – 15:00  ·  18:00 – 23:00',
    hours_sun_val: '12:00 – 16:00  ·  Closed evening',

    /* Gallery */
    gallery_page_title: 'Gallery',
    gallery_page_sub: 'A glimpse into the Nocturne experience.',
    gallery_dining: 'The Dining Room',
    gallery_bar: 'The Bar',
    gallery_kitchen: 'Behind the Scenes',
    gallery_plating: 'Signature Dishes',
    gallery_ambiance: 'Ambiance',
    gallery_events: 'Private Events',

    /* Footer */
    footer_about: 'Nocturne is an independent fine-dining restaurant in the heart of London, crafting memorable evenings since 2012.',
    footer_links: 'Quick Links',
    footer_follow: 'Follow Us',
    footer_copy: '© 2026 Nocturne Restaurant. All rights reserved.',

    /* Misc */
    price: 'Price',
  },

  es: {
    /* Nav */
    nav_home: 'Inicio',
    nav_menu: 'Menú',
    nav_about: 'Nosotros',
    nav_reservations: 'Reservas',
    nav_gallery: 'Galería',

    /* Home / Hero */
    hero_title: 'Donde Cada Bocado Cuenta una <span>Historia</span>',
    hero_sub: 'Una experiencia gastronómica refinada elaborada con ingredientes locales, menús de temporada y un ambiente que perdura mucho después del postre.',
    hero_btn_menu: 'Explorar Menú',
    hero_btn_book: 'Reservar Mesa',

    /* Home / Featured */
    featured_title: 'Destacados del Chef',
    featured_sub: 'Favoritos de temporada seleccionados por nuestro chef ejecutivo',

    dish1_name: 'Vieiras Selladas',
    dish1_desc: 'Vieiras de Hokkaido selladas con beurre blanc de azafrán, alcaparras crujientes y microgreens.',
    dish2_name: 'Risotto de Trufa',
    dish2_desc: 'Arroz arborio cocido lentamente con setas silvestres, trufa negra, parmesano añejo y aceite de trufa.',
    dish3_name: 'Fondant de Chocolate',
    dish3_desc: 'Pastel tibio de chocolate fundido con helado de vainilla y coulis de frambuesa.',

    /* Menu page */
    menu_page_title: 'Nuestro Menú',
    menu_page_sub: 'Platos cuidadosamente compuestos que celebran el sabor y la temporada.',
    menu_starters: 'Entrantes',
    menu_mains: 'Platos Principales',
    menu_desserts: 'Postres',
    menu_drinks: 'Bebidas & Cócteles',

    m_s1: 'Sopa del Día',
    m_s1_desc: 'Creación diaria del chef con verduras y hierbas de temporada.',
    m_s2: 'Carpaccio de Res',
    m_s2_desc: 'Finas láminas de solomillo, rúcula, parmesano, alioli de trufa.',
    m_s3: 'Ensalada de Burrata',
    m_s3_desc: 'Burrata cremosa con tomates heirloom, pesto de albahaca, balsámico añejo.',
    m_s4: 'Calamares Crujientes',
    m_s4_desc: 'Calamares ligeramente rebozados, alioli de limón, pimientos encurtidos.',

    m_m1: 'Pollo a la Sartén',
    m_m1_desc: 'Pechuga de pollo de corral, puré de patata, brócoli asado, jugo.',
    m_m2: 'Chuleta de Ternera',
    m_m2_desc: 'Chuleta de 300g alimentada con pasto, patatas trufadas, salsa de pimienta.',
    m_m3: 'Salmón a la Plancha',
    m_m3_desc: 'Salmón atlántico, beurre blanc de limón y eneldo, espárragos, patatas baby.',
    m_m4: 'Pappardelle de Setas',
    m_m4_desc: 'Pasta casera, mezcla de setas silvestres, crema, hierbas frescas.',

    m_d1: 'Tiramisú',
    m_d1_desc: 'Clásicas capas italianas de bizcocho empapado en espresso y mascarpone.',
    m_d2: 'Crème Brûlée',
    m_d2_desc: 'Natilla de vainilla con costra de azúcar caramelizada.',
    m_d3: 'Tarta de Limón',
    m_d3_desc: 'Curd de limón en masa quebrada con merengue tostado.',

    m_dr1: 'Nocturne Negroni',
    m_dr1_desc: 'Ginebra, Campari, vermut dulce, amargo de naranja.',
    m_dr2: 'Old Fashioned Ahumado',
    m_dr2_desc: 'Bourbon, arce ahumado, amargo aromático, humo de cerezo.',
    m_dr3: 'Espresso Martini',
    m_dr3_desc: 'Vodka, espresso fresco, licor de café, vainilla.',
    m_dr4: 'Selección de Vinos',
    m_dr4_desc: 'Tintos, blancos y espumosos seleccionados — consulte a su camarero.',

    /* About */
    about_page_title: 'Nuestra Historia',
    about_page_sub: 'Pasión, tradición y amor por reunir a las personas.',
    about_heading: 'Desde 2012',
    about_p1: 'Nocturne comenzó como un pequeño bistró de barrio con una creencia simple: la buena comida une a las personas. Más de una década después, esa misma filosofía guía cada plato que sale de nuestra cocina.',
    about_p2: 'Nuestro chef obtiene ingredientes de granjas y pescadores locales, construyendo relaciones que garantizan frescura y sostenibilidad. Cada plato es una colaboración entre lo mejor de la temporada y la creatividad de nuestro equipo.',
    about_p3: 'Creemos que cenar es más que comer: es una experiencia. Desde la iluminación ambiental hasta la lista de reproducción curada, cada detalle está diseñado para hacer tu velada inolvidable.',
    about_team: 'Conoce al Equipo',

    chef1_name: 'Marco Velli',
    chef1_role: 'Chef Ejecutivo',
    chef2_name: 'Elena Ruiz',
    chef2_role: 'Jefa de Pastelería',
    chef3_name: 'David Okonkwo',
    chef3_role: 'Sumiller',

    /* Reservations */
    res_page_title: 'Reservas',
    res_page_sub: 'Asegura tu mesa y déjanos encargarnos del resto.',
    res_form_title: 'Reservar Mesa',
    res_name: 'Nombre Completo',
    res_email: 'Correo Electrónico',
    res_phone: 'Teléfono',
    res_date: 'Fecha',
    res_time: 'Hora',
    res_guests: 'Comensales',
    res_notes: 'Peticiones Especiales',
    res_btn: 'Reservar Ahora',
    res_contact_title: 'Contacto & Horario',

    res_address_label: 'Dirección',
    res_address: '47 Elara Lane, West End, Londres WC2E 7LB',
    res_phone_label: 'Teléfono',
    res_phone_val: '+44 20 7946 0821',
    res_email_label: 'Correo',
    res_email_val: 'hola@nocturne-restaurante.com',

    hours_mon: 'Lunes – Jueves',
    hours_fri: 'Viernes – Sábado',
    hours_sun: 'Domingo',
    hours_mon_val: '12:00 – 15:00  ·  18:00 – 22:30',
    hours_fri_val: '12:00 – 15:00  ·  18:00 – 23:00',
    hours_sun_val: '12:00 – 16:00  ·  Cerrado noche',

    /* Gallery */
    gallery_page_title: 'Galería',
    gallery_page_sub: 'Un vistazo a la experiencia Nocturne.',
    gallery_dining: 'El Comedor',
    gallery_bar: 'La Barra',
    gallery_kitchen: 'Detrás de Escena',
    gallery_plating: 'Platos Estrella',
    gallery_ambiance: 'Ambiente',
    gallery_events: 'Eventos Privados',

    /* Footer */
    footer_about: 'Nocturne es un restaurante independiente de alta cocina en el corazón de Londres, creando veladas memorables desde 2012.',
    footer_links: 'Enlaces Rápidos',
    footer_follow: 'Síguenos',
    footer_copy: '© 2026 Nocturne Restaurante. Todos los derechos reservados.',

    price: 'Precio',
  }
};

/* ── Runtime ───────────────────────────────────── */
let currentLang = localStorage.getItem(LANG_KEY) || 'en';

function t(key) {
  return strings[currentLang]?.[key] ?? strings.en[key] ?? key;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key && strings[currentLang]?.[key]) {
      /* Preserve inner <span> for hero title */
      const hasSpan = el.querySelector('span');
      if (hasSpan) {
        el.innerHTML = strings[currentLang][key];
      } else {
        el.textContent = strings[currentLang][key];
      }
    }
  });
  /* Update lang-switch buttons */
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  /* Update HTML lang attribute */
  document.documentElement.lang = lang;
}

document.addEventListener('DOMContentLoaded', () => {
  setLang(currentLang);
});
