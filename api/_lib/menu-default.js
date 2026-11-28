// AUTOMATISCH aus index.html übernommen (Standard-Speisekarte).
// Wird vom Server nur benutzt, wenn in Firebase noch keine Speisekarte gespeichert ist.
// Preise ändert ihr wie bisher im Admin-Bereich – nicht hier.
export const DEFAULT_MENU = [
  {
    "id": "vorspeisen",
    "icon": "🥗",
    "title": "Warme Vorspeisen",
    "mainDish": false,
    "items": [
      {
        "name": "#10 Vegetable Pakora (vegan)",
        "price": 6.9,
        "desc": "Gemüse in Teigmantel aus Kichererbsenmehl, mit Minz-, Mango- und Picklessauce."
      },
      {
        "name": "#11 Paneer Pakora",
        "price": 7.9,
        "desc": "Hausgemachter Käse in knusprigem Teigmantel.",
        "isNew": true
      },
      {
        "name": "#12 Onions Bhaji (vegan)",
        "price": 6.9,
        "desc": "Frittierte Zwiebellaibchen."
      },
      {
        "name": "#13 Chicken Pakora",
        "price": 7.9,
        "desc": "Hühnerfleischstreifen in Teigmantel."
      },
      {
        "name": "#14 Vegetable Samosa (vegan)",
        "price": 7.9,
        "desc": "Teigtaschen mit Gemüse gefüllt."
      },
      {
        "name": "#206 Crispy Chicken Fingers (4 Stück mit Pommes)",
        "price": 8.9,
        "desc": "Knusprige Hähnchenstreifen mit Pommes frites.",
        "isNew": true
      },
      {
        "name": "#15 Chicken Wings (7 Stück)",
        "price": 8.9,
        "desc": "Knusprige Chicken Wings."
      },
      {
        "name": "#16 Gemischter Vorspeisenteller",
        "price": 12.9,
        "desc": "Für 2 Personen, auch vegetarisch möglich.",
        "isNew": true
      },
      {
        "name": "#17 Pommes frites",
        "price": 5,
        "desc": "Klassische Pommes frites."
      },
      {
        "name": "#119 Spring Roll (10 Stück)",
        "price": 5.9,
        "desc": "Knusprige Frühlingsrollen.",
        "isNew": true
      },
      {
        "name": "#118 Chicken Nuggets (8 Stück mit Pommes)",
        "price": 8.5,
        "desc": "Knusprige Chicken Nuggets mit Pommes frites.",
        "isNew": true
      },
      {
        "name": "#207 Mozzarella Sticks (6 Stück)",
        "price": 7.9,
        "desc": "Knusprig frittierte Mozzarella Sticks."
      },
      {
        "name": "#208 Chilli Cheese Nuggets (10 Stück)",
        "price": 8.5,
        "desc": "Knusprige Käse-Nuggets mit Chilli.",
        "isNew": true
      }
    ]
  },
  {
    "id": "suppen",
    "icon": "🍲",
    "title": "Suppen",
    "mainDish": false,
    "isNewCategory": true,
    "items": [
      {
        "name": "#1 Dahl Shorba",
        "price": 6,
        "desc": "Kräftige indische Linsensuppe."
      },
      {
        "name": "#2 Sabzi Shorba",
        "price": 6,
        "desc": "Indische Gemüsesuppe."
      },
      {
        "name": "#3 Tomatencremesuppe",
        "price": 6,
        "desc": "Mit Sahne verfeinert."
      },
      {
        "name": "#4 Murg Shorba",
        "price": 6.5,
        "desc": "Indische Hühnersuppe."
      }
    ]
  },
  {
    "id": "salate",
    "icon": "🥗",
    "title": "Frische knackige Salate",
    "mainDish": false,
    "note": "Auf Wunsch mit hausgemachtem Joghurt oder Essig & Öl-Dressing.",
    "items": [
      {
        "name": "#5 Season Salat",
        "price": 6.9,
        "desc": "Gemischter Salat mit Gurken, Tomaten, Mais und Karotten.",
        "isNew": true
      },
      {
        "name": "#6 Tomatensalat",
        "price": 6.9,
        "desc": "Tomaten mit Zwiebeln.",
        "isNew": true
      },
      {
        "name": "#7 Indian Salat",
        "price": 9.9,
        "desc": "Gebratene Hühnerbruststreifen, Mais, Champignons, Karotten und Zwiebeln.",
        "isNew": true
      },
      {
        "name": "Gemischter Salat",
        "price": 6.9,
        "desc": "Frischer Salat mit Gurken, Tomaten, Mais und Dressing."
      },
      {
        "name": "#8 Chef Salat",
        "price": 9.9,
        "desc": "Gemischter Salat mit Käse, Zwiebeln, Karotten, Champignons und gegrilltem Hühnerfleisch."
      },
      {
        "name": "#9 Fitness-Salat",
        "price": 9.7,
        "desc": "Gemischter Salat mit Hühnerbruststreifen, Mais, Oliven und Peperoni.",
        "isNew": true
      },
      {
        "name": "Thunfisch Salat",
        "price": 9.9,
        "desc": "Mit Thunfisch, Gemüse und Oliven."
      }
    ]
  },
  {
    "id": "pizza",
    "icon": "🍕",
    "title": "Pizza Spezialitäten",
    "mainDish": true,
    "note": "Alle Pizzen werden mit Tomatensauce und Käse zubereitet. Wähle deine Größe nach Klick auf \"+\".",
    "items": [
      {
        "name": "#234 Pizzabrot",
        "price": 6,
        "desc": "Ohne Tomatensauce, ohne Käse.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 6
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 6.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": null
          }
        ],
        "familyOnRequest": true
      },
      {
        "name": "#235 Pizzabrot mit Knoblauch",
        "price": 6,
        "desc": "Mit Knoblauch.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 6
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 6.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": null
          }
        ],
        "familyOnRequest": true
      },
      {
        "name": "#236 Pizza Margherita",
        "price": 9,
        "desc": "Käse und Tomatensauce.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 10
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 20.9
          }
        ]
      },
      {
        "name": "#237 Pizza Salami",
        "price": 9.9,
        "desc": "Käse, Tomatensauce, Salami.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#238 Pizza Prosciutto",
        "price": 9.9,
        "desc": "Käse, Tomatensauce, Vorderschinken.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#239 Pizza Regina",
        "price": 9.9,
        "desc": "Käse, Tomatensauce, Vorderschinken, Champignons.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#240 Pizza Capricciosa",
        "price": 10.9,
        "desc": "Käse, Tomatensauce, Salami, Vorderschinken, Champignons, Peperoni, Artischocken.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 24.5
          }
        ]
      },
      {
        "name": "#241 Pizza Salami Schinken",
        "price": 9.9,
        "desc": "Käse, Tomatensauce, Vorderschinken, Salami.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#242 Pizza Vegetarisch",
        "price": 9.9,
        "desc": "Käse, Tomatensauce, Zucchini, Champignons, Broccoli, Paprika.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#243 Pizza Hawaii",
        "price": 9.9,
        "desc": "Käse, Tomatensauce, Vorderschinken, Ananas.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#244 Pizza Quattro Formaggi",
        "price": 10.9,
        "desc": "Käse, Tomatensauce, mit vier Käsesorten.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#245 Pizza Tonno",
        "price": 10.9,
        "desc": "Käse, Tomatensauce, Thunfisch, Zwiebeln.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 24.5
          }
        ]
      },
      {
        "name": "#246 Pizza Döner",
        "price": 9.9,
        "desc": "Käse, Tomatensauce, Dönerfleisch.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#247 Pizza Parma Rucola",
        "price": 10.9,
        "desc": "Käse, Tomatensauce, Mozzarella, Parmaschinken, Rucola, frische Tomaten.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 27
          }
        ]
      },
      {
        "name": "#248 Pizza Oliven",
        "price": 9.9,
        "desc": "Mit Käse, Tomatensauce und Oliven.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#249 Pizza Bella",
        "price": 9.9,
        "desc": "Mit Käse, Tomatensauce, Oliven, Champignons und Zwiebeln.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#250 Pizza Scampi",
        "price": 11.5,
        "desc": "Käse, Tomatensauce, Scampis.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 11.5
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 13.5
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 26.9
          }
        ]
      },
      {
        "name": "#251 Pizza Americana",
        "price": 10.9,
        "desc": "Käse, Tomatensauce, Salami, Champignons, Mais, Zwiebeln.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.5
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#252 Pizza Meeresfrüchte",
        "price": 11.5,
        "desc": "Käse, Tomatensauce, Meeresfrüchte, Knoblauch.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 11.5
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 13.5
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 25.9
          }
        ]
      },
      {
        "name": "#253 Pizza Chicken Tikka",
        "price": 11.9,
        "desc": "Käse, Tomatensauce, Zwiebeln, gegrilltes Hähnchenfleisch.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 11.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 14.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 27
          }
        ]
      },
      {
        "name": "#254 Pizza Kadai Cheese",
        "price": 11.9,
        "desc": "Käse, Tomatensauce, Zwiebeln, Kadai-Cheese.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 11.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 14.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 27
          }
        ]
      },
      {
        "name": "#255 Pizza Diavolo",
        "price": 9.9,
        "desc": "Salami, Zwiebeln, Vorderschinken, Peperoni, Chili.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#256 Pizza Funghi",
        "price": 9.9,
        "desc": "Mit Tomatensauce, Käse und Champignons.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#257 Pizza Venezia",
        "price": 10.9,
        "desc": "Mit Thunfisch, Zwiebeln und Paprika.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 24.9
          }
        ]
      },
      {
        "name": "#258 Pizza California",
        "price": 9.9,
        "desc": "Mit Oliven und Champignons.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.5
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#259 Pizza Siciliana",
        "price": 9.9,
        "desc": "Mit Salami und Champignons.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#260 Pizza Bologna (scharf)",
        "price": 10.5,
        "desc": "Mit Paprika, Hähnchenfleisch, Knoblauch und Zwiebeln.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.5
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.5
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#261 Pizza Sucuk",
        "price": 9.9,
        "desc": "Mit würzigem Sucuk, Funghi, Knoblauch.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.5
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#262 Pizza Quattro Stagioni",
        "price": 10.9,
        "desc": "Mit Salami, Vorderschinken, Pilzen, Ei und Peperoni.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 24.9
          }
        ]
      },
      {
        "name": "#263 Pizza Rucola",
        "price": 9.9,
        "desc": "Mit Tomaten, Mozzarella und Rucola.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#264 Pizza Calabrese",
        "price": 9.9,
        "desc": "Mit scharfer Salami.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#265 Pizza Kartoffel",
        "price": 9.9,
        "desc": "Mit Kartoffeln und Oliven.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 11.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#266 Pizza Mario",
        "price": 10.9,
        "desc": "Mit Schinken, Salami, Jalapenos (scharf), Knoblauch und Zwiebeln.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 23.9
          }
        ]
      },
      {
        "name": "#267 Pizza Rocket",
        "price": 9.9,
        "desc": "Mit Chicken, Ananas und Currypulver.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 9.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 24.9
          }
        ]
      },
      {
        "name": "#268 Pizza Salvatore (scharf)",
        "price": 10.9,
        "desc": "Mit Salami, Chicken, Pilzen, Peperoni und Oliven.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 24.9
          }
        ]
      },
      {
        "name": "#269 Pizza Tofu (vegan)",
        "price": 10.9,
        "desc": "Mit Tofu und frischem Gemüse.",
        "sizes": [
          {
            "id": "28",
            "label": "28 cm",
            "sub": "Klein",
            "price": 10.9
          },
          {
            "id": "32",
            "label": "32 cm",
            "sub": "Standard",
            "price": 12.9
          },
          {
            "id": "fam",
            "label": "Familie",
            "sub": "Groß",
            "price": 25.9
          }
        ]
      }
    ]
  },
  {
    "id": "pasta",
    "icon": "🍝",
    "title": "Pasta Spezialitäten",
    "mainDish": true,
    "items": [
      {
        "name": "#222 Spaghetti Napoli",
        "price": 10.9,
        "desc": "Mit Tomatensauce."
      },
      {
        "name": "#223 Spaghetti Carbonara",
        "price": 11.5,
        "desc": "Mit Vorderschinken, Ei und Sahnesauce."
      },
      {
        "name": "#224 Spaghetti Aglio Olio",
        "price": 10.9,
        "desc": "Mit Knoblauch und Olivenöl."
      },
      {
        "name": "#225 Spaghetti Tonno",
        "price": 11.9,
        "desc": "Mit Thunfisch.",
        "isNew": true
      },
      {
        "name": "#229 Penne Arrabbiata",
        "price": 10.9,
        "desc": "Mit Knoblauch und Tomatensauce."
      },
      {
        "name": "#231 Penne Pollo",
        "price": 11.9,
        "desc": "Mit Hühnerfleisch."
      },
      {
        "name": "#232 Penne (vegetarisch)",
        "price": 10.5,
        "desc": "Mit Aurorasauce.",
        "isNew": true
      },
      {
        "name": "#230 Penne Napoli",
        "price": 10.9,
        "desc": "Mit Tomatensauce.",
        "isNew": true
      },
      {
        "name": "#210 Tortellini Napoli",
        "price": 11.9,
        "desc": "Mit Ricotta, Spinat und Tomatensauce."
      },
      {
        "name": "#211 Tortellini La Panna",
        "price": 11.9,
        "desc": "Mit Ricotta, Spinat, Vorderschinken und Sahnesauce.",
        "isNew": true
      },
      {
        "name": "#212 Tortellini Quattro",
        "price": 11.9,
        "desc": "Mit Ricotta, Spinat und vier Käsesorten.",
        "isNew": true
      },
      {
        "name": "#214 Rigatoni Napoli",
        "price": 10.9,
        "desc": "Mit Tomatensauce.",
        "isNew": true
      },
      {
        "name": "#215 Rigatoni Arrabbiata",
        "price": 10.9,
        "desc": "Mit Knoblauch und Tomatensauce.",
        "isNew": true
      },
      {
        "name": "#216 Rigatoni Carbonara",
        "price": 11.5,
        "desc": "Mit Vorderschinken, Ei und Sahnesauce.",
        "isNew": true
      },
      {
        "name": "#217 Rigatoni Quattro",
        "price": 11.9,
        "desc": "Mit vier Käsesorten.",
        "isNew": true
      },
      {
        "name": "#218 Rigatoni Al Forno",
        "price": 11.9,
        "desc": "Mit Erbsen, Vorderschinken, Champignons, Tomaten-Sahnesauce, mit Käse überbacken.",
        "isNew": true
      },
      {
        "name": "#219 Rigatoni Tonno",
        "price": 11.9,
        "desc": "Mit Thunfisch und Aurorasauce.",
        "isNew": true
      },
      {
        "name": "#220 Rigatoni Pesto",
        "price": 11.9,
        "desc": "Mit Pesto.",
        "isNew": true
      },
      {
        "name": "#221 Rigatoni Gorgonzola",
        "price": 11.9,
        "desc": "Mit Gorgonzolasauce.",
        "isNew": true
      }
    ]
  },
  {
    "id": "huehnerfleisch",
    "icon": "🍗",
    "title": "Hühnerfleisch-Spezialitäten",
    "mainDish": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#70 Chicken Curry",
        "price": 14.9,
        "desc": "Zartes Hühnerfleisch in kräftiger Currysauce."
      },
      {
        "name": "#71 Chicken Badam Pasanda",
        "price": 14.9,
        "desc": "Zartes Hühnerfleisch in Nuss-Safransauce.",
        "isNew": true
      },
      {
        "name": "#72 Kashmiri Chicken Korma",
        "price": 14.9,
        "desc": "Zartes Hühnerfleisch in Kokosmilch-Safransauce, mit Trockenfrüchten garniert.",
        "isNew": true
      },
      {
        "name": "#73 Kadai Chicken",
        "price": 14.9,
        "desc": "Zartes Hühnerfleisch, Zwiebeln und Paprika in Currysauce."
      },
      {
        "name": "#74 Chicken Jalfrezi (scharf)",
        "price": 14.9,
        "desc": "Hühnerfleisch mit Paprika und Zwiebeln, scharf.",
        "isNew": true
      },
      {
        "name": "#75 Chicken Vindaloo (sehr scharf)",
        "price": 14.9,
        "desc": "Hühnerfleisch mit Kartoffeln in Vindaloosauce, sehr scharf."
      },
      {
        "name": "#76 Chili Chicken (scharf)",
        "price": 14.9,
        "desc": "Hühnerfleisch auf Rajastan-Art in süß-saurer Chilisauce, scharf.",
        "isNew": true
      },
      {
        "name": "#77 Butter Chicken",
        "price": 14.9,
        "desc": "Hühnerfleisch mit Cashewnüssen in Butter-Tomatensauce."
      },
      {
        "name": "#78 Chicken Tikka Masala",
        "price": 14.9,
        "desc": "Zartes gegrilltes Hühnerfleisch in Masalasauce."
      },
      {
        "name": "#79 Mango Chicken",
        "price": 14.9,
        "desc": "Zartes Hühnerfleisch mit frischer Mango in Mango-Safran-Cashewnuss-Sauce."
      },
      {
        "name": "#80 Chicken Palak",
        "price": 14.9,
        "desc": "Zartes Hühnerfleisch in Spinatcreation.",
        "isNew": true
      }
    ]
  },
  {
    "id": "lamm",
    "icon": "🐑",
    "title": "Lamm-Spezialitäten",
    "mainDish": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#34 Lamm Curry",
        "price": 16.9,
        "desc": "Lammfleisch in kräftiger Currysauce."
      },
      {
        "name": "#35 Kashmiri Muglai Meat",
        "price": 16.9,
        "desc": "Lammfleisch in Mandel-Safran-Sahnesauce.",
        "isNew": true
      },
      {
        "name": "#36 Bhunna Ghost",
        "price": 16.9,
        "desc": "Gebratenes Lammfleisch mit Ingwer und Röstzwiebeln in kräftiger Sauce.",
        "isNew": true
      },
      {
        "name": "#37 Mutton Vindaloo (scharf)",
        "price": 16.9,
        "desc": "Zartes Lammfleisch mit Kartoffeln in Vindaloo-Sauce, scharf."
      },
      {
        "name": "#38 Kadai Ghost",
        "price": 16.9,
        "desc": "Gebratenes Lammfleisch mit Zwiebeln und Paprika in Currysauce.",
        "isNew": true
      },
      {
        "name": "#39 Rogan Josh (mittelscharf)",
        "price": 16.9,
        "desc": "Lammfleisch in Rogansauce, mittelscharf."
      },
      {
        "name": "#81 Palak Ghost",
        "price": 16.9,
        "desc": "Lammfleisch mit Spinat in Currysauce, mit Sahne.",
        "isNew": true
      },
      {
        "name": "#88 Bhindi Ghost",
        "price": 16.9,
        "desc": "Lammfleisch mit Okraschoten in Masalasauce.",
        "isNew": true
      },
      {
        "name": "#89 Lamm Mango",
        "price": 16.9,
        "desc": "Lammfleisch in Mango-Mandel-Cashew-Sauce."
      }
    ]
  },
  {
    "id": "vegetarisch",
    "icon": "🥦",
    "title": "Vegetarische Spezialitäten",
    "mainDish": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#40 Bombay Alu (vegan, scharf)",
        "price": 12.9,
        "desc": "Kartoffeln in kräftiger Zitronengrassauce, scharf.",
        "isNew": true
      },
      {
        "name": "#41 Alu Ghobi (vegan)",
        "price": 12.9,
        "desc": "Blumenkohl mit Kartoffeln, nach indischer Art."
      },
      {
        "name": "#42 Shahi Paneer",
        "price": 13.9,
        "desc": "Hausgemachter Käse zubereitet in Tomaten-Sahnesauce."
      },
      {
        "name": "#43 Palak Paneer",
        "price": 13.9,
        "desc": "Hausgemachter Käse in Spinatcreation."
      },
      {
        "name": "#44 Channa Masala",
        "price": 12.9,
        "desc": "Kichererbsen mit frischen Tomaten und Ingwer in Currysauce.",
        "isNew": true
      },
      {
        "name": "#45 Kadai Paneer",
        "price": 13.9,
        "desc": "Gebratener hausgemachter Käse mit Zwiebeln und Paprika in Currysauce, in der Pfanne serviert.",
        "isNew": true
      },
      {
        "name": "#46 Dal Talka",
        "price": 12.9,
        "desc": "Indisches Nationalgericht: Linsen mit Butter zubereitet.",
        "isNew": true
      },
      {
        "name": "#47 Navrattan Korma",
        "price": 13.5,
        "desc": "Frisches Gemüse in Kokos-Safran-Sahnesauce, garniert mit Trockenfrüchten.",
        "isNew": true
      },
      {
        "name": "#48 Bhindi Masala (vegan)",
        "price": 12.9,
        "desc": "Frische Okraschoten mit Ingwer in kräftiger Sauce.",
        "isNew": true
      },
      {
        "name": "#49 Baingan Ka Bharta (vegan)",
        "price": 12.9,
        "desc": "Auberginen püriert, mit Zwiebeln, Tomaten und Ingwer, pikant.",
        "isNew": true
      },
      {
        "name": "#50 Mixed Vegetables",
        "price": 12.9,
        "desc": "Frisches Gemüse zubereitet in Tomaten-Sahnesauce."
      },
      {
        "name": "#93 Vegetable Mango",
        "price": 12.9,
        "desc": "Frisches Gemüse und Käse in Mango-Cashew-Sauce.",
        "isNew": true
      },
      {
        "name": "#94 Alu Vindaloo (vegan, scharf)",
        "price": 12.9,
        "desc": "Kartoffeln in Vindaloosauce, scharf.",
        "isNew": true
      }
    ]
  },
  {
    "id": "biryani",
    "icon": "🍚",
    "title": "Biryani",
    "mainDish": true,
    "items": [
      {
        "name": "#24 Chicken Biryani",
        "price": 14.9,
        "desc": "Mit Hühnerfleisch, Mandeln und Rosinen."
      },
      {
        "name": "#23 Mutton Biryani",
        "price": 15.9,
        "desc": "Mit Lammfleisch."
      },
      {
        "name": "#25 Vegetable Biryani",
        "price": 13.9,
        "desc": "Vegetarisches Biryani."
      }
    ]
  },
  {
    "id": "asia",
    "icon": "🍜",
    "title": "Asiatische Nudeln & Reisgerichte",
    "mainDish": true,
    "isNewCategory": true,
    "items": [
      {
        "name": "#57 Gebratene Nudeln mit Gemüse",
        "price": 10.9,
        "desc": "Wok-gebratene Nudeln mit frischem Gemüse."
      },
      {
        "name": "#58 Gebratene Nudeln mit Hühnerfleisch",
        "price": 10.9,
        "desc": "Wok-gebratene Nudeln mit Hühnerfleisch."
      },
      {
        "name": "#59 Gebratene Nudeln Spezial",
        "price": 12.9,
        "desc": "Mit Gemüse, Hummerkrabben und Hühnerfleisch."
      },
      {
        "name": "#60 Gebratener Eierreis mit Hühnerfleisch",
        "price": 11.9,
        "desc": "Wok-gebratener Eierreis mit Hühnerfleisch."
      },
      {
        "name": "#61 Curryreis Spezial",
        "price": 12.9,
        "desc": "Mit Hummerkrabben, Hühnerfleisch und Gemüse."
      }
    ]
  },
  {
    "id": "fisch",
    "icon": "🐟",
    "title": "Fisch-Spezialitäten",
    "mainDish": true,
    "isNewCategory": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#62 Fisch Chili",
        "price": 15.9,
        "desc": "Fischfilet in Paprika."
      },
      {
        "name": "#63 Fisch Jalfrezi (scharf)",
        "price": 15.9,
        "desc": "Gebratenes Fischfilet mit Paprika und Zwiebeln, scharf."
      },
      {
        "name": "#64 Fisch Mango",
        "price": 15.9,
        "desc": "Fischfilet mit frischer Mango, in Mango-Safran-Cashewnuss-Sauce."
      },
      {
        "name": "#65 Bengali Shrimps Curry",
        "price": 15.9,
        "desc": "Krabben in kräftiger Currysauce."
      },
      {
        "name": "#66 Jheenga Khumb Wala",
        "price": 19.9,
        "desc": "Riesengarnelen mit Champignons, Knoblauch und Ingwer in Mandelsauce."
      },
      {
        "name": "#67 Jheenga Jalfrezi (scharf)",
        "price": 19.9,
        "desc": "Riesengarnelen mit Paprika und Zwiebeln, scharf."
      },
      {
        "name": "#68 Jheenga Chili",
        "price": 19.9,
        "desc": "Riesengarnelen auf Rajastan-Art, in süß-saurer Chilisauce."
      },
      {
        "name": "#90 Fisch Badam Pasanda",
        "price": 15.9,
        "desc": "Fischfilet in Mandel-Cashewnuss-Sauce."
      }
    ]
  },
  {
    "id": "ente",
    "icon": "🦆",
    "title": "Entenfleisch-Spezialitäten",
    "mainDish": true,
    "isNewCategory": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#83 Ente Mango",
        "price": 17.9,
        "desc": "Gebratenes Entenfleisch in Mango-Mandel-Sahnesauce."
      },
      {
        "name": "#84 Ente Jalfrezi (scharf)",
        "price": 17.9,
        "desc": "Gebratenes Entenfleisch, Zwiebeln und Paprika, scharf."
      },
      {
        "name": "#85 Ente Curry",
        "price": 17.9,
        "desc": "Gebratenes Entenfleisch in Currysauce."
      },
      {
        "name": "#86 Ente Kadai",
        "price": 17.9,
        "desc": "Gebratenes Entenfleisch, Zwiebeln und Paprika in Currysauce."
      },
      {
        "name": "#87 Ente Masala",
        "price": 17.9,
        "desc": "Gebratenes Entenfleisch in Masalasauce."
      }
    ]
  },
  {
    "id": "tofusoja",
    "icon": "🌱",
    "title": "Tofu- und Sojaspezialitäten",
    "mainDish": true,
    "isNewCategory": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#150 Tofu Curry (vegan)",
        "price": 12.9,
        "desc": "Tofu in Currysauce."
      },
      {
        "name": "#151 Tofu Masala (vegan)",
        "price": 12.9,
        "desc": "Tofu in Masalasauce."
      },
      {
        "name": "#152 Tofu Chili (vegan)",
        "price": 12.9,
        "desc": "Tofu in süß-saurer Chilisauce."
      },
      {
        "name": "#153 Tofu Jalfrezi (vegan)",
        "price": 12.9,
        "desc": "Tofu mit Zwiebeln und Paprika."
      },
      {
        "name": "#154 Tofu Erdnuss (vegan)",
        "price": 12.9,
        "desc": "Tofu in Erdnuss-Sauce."
      },
      {
        "name": "#155 Tofu Thai Curry (vegan)",
        "price": 12.9,
        "desc": "Tofu mit rotem Curry und Kokosmilch."
      },
      {
        "name": "#203 Soya Chaap Masala (vegan)",
        "price": 13.9,
        "desc": "Soja-Chaap in Masalasauce."
      },
      {
        "name": "#204 Soya Chaap Curry (vegan)",
        "price": 13.9,
        "desc": "Soja-Chaap in kräftiger Currysauce."
      },
      {
        "name": "#205 Makhani Soya Chaap (vegetarisch)",
        "price": 13.9,
        "desc": "Soja-Chaap mit Cashewnüssen in Butter-Tomatensauce."
      }
    ]
  },
  {
    "id": "hausspez",
    "icon": "⭐",
    "title": "Spezialitäten des Hauses",
    "mainDish": true,
    "isNewCategory": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#510 Thai Gemüse-Curry (vegan)",
        "price": 12.9,
        "desc": "Gemüse und Kokosmilch mit rotem Curry."
      },
      {
        "name": "#51 Thai Curry Chicken (scharf)",
        "price": 12.9,
        "desc": "Hühnerfleisch gebraten mit rotem Curry, Kokosmilch und Gemüse, scharf."
      },
      {
        "name": "#52 Gong Bao (scharf)",
        "price": 12.9,
        "desc": "Hühnerfleisch gebraten mit versch. Gemüse, Erdnüssen in dunkler würzig-pikanter Sauce, scharf."
      },
      {
        "name": "#205A Thai Hummerkrabben-Curry",
        "price": 16.9,
        "desc": "Hummerkrabben mit Gemüse und Kokosmilch."
      },
      {
        "name": "#53 Knusprige Ente Suan Yon Art",
        "price": 17.9,
        "desc": "Mit verschiedenem Gemüse und Knoblauch, leicht scharf."
      },
      {
        "name": "#54 Knusprige Ente süß-sauer",
        "price": 17.9,
        "desc": "Mit Ananas und Gemüse."
      },
      {
        "name": "#55 Knusprige Ente Thai-Curry",
        "price": 17.9,
        "desc": "Mit rotem Thai-Curry, Kokosmilch und Gemüse."
      },
      {
        "name": "#56 Knusprige Ente Erdnuss",
        "price": 17.9,
        "desc": "Mit Erdnuss-Sauce, leicht scharf."
      }
    ]
  },
  {
    "id": "unsspez",
    "icon": "🔥",
    "title": "Unsere Spezialitäten (Tandoori)",
    "mainDish": true,
    "isNewCategory": true,
    "note": "Alle Spezialitäten werden mit Basmatireis serviert.",
    "items": [
      {
        "name": "#19 Shahi Kalmi Kabab",
        "price": 15.5,
        "desc": "Hühnerfleisch mit speziellen Gewürzen."
      },
      {
        "name": "#20 Chicken Tikka",
        "price": 15.5,
        "desc": "Zarte marinierte Hühnerfleischstücke, gegrillt."
      },
      {
        "name": "#21 Haryali Malai Kabab",
        "price": 15.5,
        "desc": "Hühnerfleisch in Spinat-, Minze- und Koriandersauce."
      },
      {
        "name": "#22 Bombay Tandoori",
        "price": 15.5,
        "desc": "Hühnerfleisch mariniert."
      }
    ]
  },
  {
    "id": "brot",
    "icon": "🫓",
    "title": "Tandoori-Brot",
    "mainDish": false,
    "items": [
      {
        "name": "#26 Naan (vegan)",
        "price": 3.5,
        "desc": "Ovales Brot aus Hefeteig."
      },
      {
        "name": "#27 Butter Naan",
        "price": 3.9,
        "desc": "Mit Butter."
      },
      {
        "name": "#29 Knoblauch Naan",
        "price": 3.5,
        "desc": "Mit Knoblauch."
      },
      {
        "name": "Rosinen Naan",
        "price": 3.9,
        "desc": "Mit Rosinen.",
        "isNew": true
      },
      {
        "name": "#30 Pappadam",
        "price": 3.9,
        "desc": "Knusprige Linsen-Cracker.",
        "isNew": true
      }
    ]
  },
  {
    "id": "joghurt",
    "icon": "🥛",
    "title": "Joghurtspeisen",
    "mainDish": false,
    "isNewCategory": true,
    "items": [
      {
        "name": "#200 Plain Dahi",
        "price": 3.9,
        "desc": "Einfacher Joghurt."
      },
      {
        "name": "#201 Khere ka Raita",
        "price": 4.5,
        "desc": "Joghurt mit Gurken, fein gewürzt."
      },
      {
        "name": "#202 Alu ka Raita",
        "price": 4.5,
        "desc": "Joghurt mit Kartoffeln, fein gewürzt."
      }
    ]
  },
  {
    "id": "desserts",
    "icon": "🍮",
    "title": "Hausgemachte Desserts",
    "mainDish": false,
    "items": [
      {
        "name": "#31 Hausgemachte Mangocreme",
        "price": 5.9,
        "desc": "Mit Vanilleeis."
      },
      {
        "name": "#33 Gulab Jamun",
        "price": 4.5,
        "desc": "Bällchen aus Milch und Quark in Honig."
      }
    ]
  },
  {
    "id": "getraenke",
    "icon": "🥤",
    "title": "Alkoholfreie Getränke",
    "mainDish": false,
    "items": [
      {
        "name": "#100 Coca-Cola 1,0l",
        "price": 3.5,
        "desc": "Erfrischungsgetränk."
      },
      {
        "name": "#101 Apfel-/Orangensaft 1,0l",
        "price": 3.9,
        "desc": "Apfelsaft oder Orangensaft, zzgl. Pfand 0,15 €."
      },
      {
        "name": "#102a Lycheenektar 1,0l",
        "price": 3.9,
        "desc": "Lycheenektar (zzgl. Pfand 0,15 €).",
        "isNew": true
      },
      {
        "name": "#102b Mangonektar 1,0l",
        "price": 3.9,
        "desc": "Mangonektar (zzgl. Pfand 0,15 €).",
        "isNew": true
      },
      {
        "name": "#102c Maracujanektar 1,0l",
        "price": 3.9,
        "desc": "Maracujanektar (zzgl. Pfand 0,15 €).",
        "isNew": true
      },
      {
        "name": "#102d Guavanektar 1,0l",
        "price": 3.9,
        "desc": "Guavanektar (zzgl. Pfand 0,15 €).",
        "isNew": true
      },
      {
        "name": "#104 Lassi süß oder salzig 1,0l",
        "price": 7.9,
        "desc": "Indisches Joghurtgetränk, süß oder salzig (zzgl. Pfand 0,15 €).",
        "isNew": true
      },
      {
        "name": "#105 Mango Lassi 1,0l",
        "price": 7.9,
        "desc": "Indisches Joghurtgetränk mit Mango (zzgl. Pfand 0,15 €)."
      }
    ]
  },
  {
    "id": "alkoholisch",
    "icon": "🍷",
    "title": "Biere & Wein",
    "mainDish": false,
    "isNewCategory": true,
    "ageRestricted": true,
    "items": [
      {
        "name": "#103a Helle Augustiner",
        "price": 3,
        "desc": "Münchner Helles Bier."
      },
      {
        "name": "#103b Weissbier Franziskaner",
        "price": 3,
        "desc": "Bayerisches Weissbier.",
        "isNew": true
      },
      {
        "name": "#103c Alkoholfreies Bier",
        "price": 3,
        "desc": "Erfrischendes Bier ohne Alkohol.",
        "isNew": true
      },
      {
        "name": "#110 Lugana 0,75l",
        "price": 9.9,
        "desc": "Italienischer Weißwein.",
        "isNew": true
      },
      {
        "name": "#111 Pinot Grigio 0,75l",
        "price": 9.9,
        "desc": "Italienischer Weißwein."
      },
      {
        "name": "#112 Chardonnay 0,75l",
        "price": 9.9,
        "desc": "Weißwein."
      },
      {
        "name": "#113 Chianti 0,75l",
        "price": 9.9,
        "desc": "Italienischer Rotwein."
      },
      {
        "name": "#114 Merlot 0,75l",
        "price": 9.9,
        "desc": "Roter Wein."
      },
      {
        "name": "#115 Lambrusco 0,75l",
        "price": 9.9,
        "desc": "Italienischer Schaumwein."
      }
    ]
  }
];

export const PIZZA_EXTRAS = {
  "gunstig": {
    "price": 1,
    "label": "Extras +1,00 €",
    "items": [
      "Paprika",
      "Ananas",
      "Artischocken",
      "Broccoli",
      "Champignons",
      "Gorgonzola",
      "Oliven",
      "Mais",
      "Rucola",
      "Knoblauch",
      "Salami",
      "Spinat",
      "Tomaten",
      "Zucchini",
      "Zwiebeln",
      "Chili"
    ]
  },
  "mittel": {
    "price": 1.2,
    "label": "Extras +1,20 €",
    "items": [
      "Speck",
      "Mozzarella",
      "Thunfisch",
      "Vorderschinken"
    ]
  },
  "teuer": {
    "price": 2,
    "label": "Extras +2,00 €",
    "items": [
      "Meeresfrüchte"
    ]
  }
};

// Liefergebiet: PLZ -> [Ort, Mindestbestellwert in €] (wie in index.html)
export const PLZ_ZONES = {
    "85598": ["Baldham", 19], "85591": ["Vaterstetten", 21],
    "85630": ["Grasbrunn", 25], "85540": ["Haar", 25],
    "85551": ["Kirchheim", 45], "85599": ["Parsdorf", 25],
    "85604": ["Zorneding", 25], "85586": ["Poing", 50],
    "85614": ["Kirchseeon", 45], "85640": ["Putzbrunn", 40],
    "85646": ["Anzing", 45], "81827": ["Trudering", 50],
    "85622": ["Feldkirchen", 25],
  };
