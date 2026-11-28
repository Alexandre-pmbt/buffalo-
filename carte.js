// Carte BUFFALO affichée sur le site. Pour changer un prix ou un plat, modifier la ligne correspondante.
// Un plat : [nom, description, prix en F]. Prix null = non affiché. Un tableau de prix = plusieurs formats (voir "cols").
window.BUFFALO_CARTE = [
  { id:"manger", label:"À manger", note:"Cuisine ouverte de 11h à 13h30 et de 18h30 à 21h30.", img:"img/burger.webp", groups:[
    { t:"Apéro & tapas", s:"À grignoter, à partager", items:[
      ["Saucissons","Saucisson local",600],["Frites","Assaisonnement spécial, aïoli ou ketchup",500],["Frites de patates douces","Sauce cheddar ou aïoli",700],
      ["Poutine","Frites, sauce brune, mozzarella",800],["Bruschetta de légumes grillés","Courgette, poivron, aubergine, chèvre et miel",800],["Calamars frits","Sauce aïoli",800],
      ["Croque pané","Jambon fumé, cheddar, tomate",900],["Piadine au poulet mariné","Pesto, salade, tomate",1000] ]},
    { t:"Les planches", s:"À partager", items:[
      ["Le Stadium","Wrap de poulet, mozzarella panée, frites",1600],["Planche du charcutier","Jambon, saucisson, terrine, jambon cru",1900],
      ["Les duos charcuterie-fromage","Jambon cru, saucisson, terrine, sélection de fromages",1900],["Assiette de friture « côté mer »","Poulpe, thon pané, crevettes, calamars",2500],
      ["Planche mixte","Mozzarella panée, ailes Buffalo, frites",2500],["La Big Planche BUFFALO","Pour 4 à 5 personnes : ribs 500 g, bavette 500 g, chicken wings 350 g, frites 750 g, sauce du chef",7900] ]},
    { t:"Les entrées", items:[
      ["Salade veggies","Quinoa, pois chiches, betterave, avocat, tomate, œuf dur, vinaigrette",1500],["Salade César poulet & crevettes","Salade, poulet grillé, crevettes, tomates, œuf dur, parmesan, sauce César",1800],
      ["Tartare de thon et crevettes","Thon cru mariné, crevettes, citron, tomate, concombre, sauce du chef",1800] ]},
    { t:"Les plats", s:"Viandes : 2 accompagnements et une sauce au choix", items:[
      ["Salade César poulet & crevettes","Portion repas : salade, poulet grillé, crevettes, tomates, œuf dur, parmesan, sauce César",2500],["Tartare de thon et crevettes","Thon cru mariné, crevettes, citron, tomate, concombre, sauce du chef, frites",2500],
      ["Fish and chips","Filet de poisson pané, frites, sauce tartare",2500],["Crevettes à l'ail","Ail, beurre, accompagnement au choix",2900],
      ["Bavette grillée 200 g","Sauce et accompagnement au choix",2900],["Entrecôte grillée 250 g","Sauce et accompagnement au choix",3100],["Entrecôte grillée 350 g","Sauce et accompagnement au choix",3800],
      ["Travers de porc","Sauce et accompagnement au choix",null] ],
      foot:"Accompagnements : frites, haricots verts, purée de patate douce, salade, riz ou riz au lait de coco (supplément : 400 F). Sauces : poivre, roquefort, barbecue, champignons, tartare, beurre maître d'hôtel, cheddar ou brune (supplément : 300 F)." },
    { t:"Les burgers", s:"Tous servis avec des frites", items:[
      ["Le Buffalo","Poulet mariné, brie, bacon, salade, tomate, sauce tartare",2400],["Le Double Buffalo","Double poulet mariné, brie, bacon, salade, tomate, sauce tartare",2800],
      ["Le Champion","Steak de bœuf haché, bacon, cheddar, salade, tomate, secret sauce",2400],["Le Double Champion","Double steak de bœuf haché, bacon, cheddar, salade, tomate, secret sauce",2800],
      ["Le Burger veggie","Galette de légumes et pommes de terre, cheddar ou comté, petits pois, oignons, sauce tartare",2400],
      ["Fish burger","Filet de poisson pané, salade, coleslaw, sauce tartare",2400],["Le Double Fish burger","Double filet de poisson pané, salade, coleslaw, sauce tartare",2800] ]},
    { t:"Menu enfant", items:[ ["Plat + boisson + dessert","Nuggets de poulet, poisson pané ou cheeseburger, avec 1 boule de glace et un jus de 25 cl ou eau",1400] ]},
    { t:"Les desserts", items:[
      ["Coupe de glace","2 boules, glace ou sorbet",700],["La Brioche BUFFALO","",900],["Tiramisu","Caramel beurre salé, bananes",950],["Mousse au chocolat","",950],["Profiteroles","",950],
      ["Crème brûlée","",950],["Café ou chocolat liégeois","",950],["Tarte du jour","",950],["Café gourmand","Mousse au chocolat, crème brûlée, tiramisu et café",1100],
      ["Banana split","Banane, glace, chantilly, coulis chocolat ou fruits rouges, amandes effilées, cerise",1250] ]}
  ]},
  { id:"petitdej", label:"Petit-déjeuner", note:"Samedi et dimanche, de 8h à 11h.", img:"img/dej.webp", groups:[
    { t:"À la carte", items:[
      ["Panier de viennoiseries + toast","2 viennoiseries, 5 toasts, beurre, confiture",900],["La Brioche BUFFALO","Caramel au beurre salé",900],
      ["Œufs au choix + bacon ou jambon & toast","Œuf au plat, omelette ou œuf brouillé",1200],["Œufs Bénédicte, avocat, bacon & toast","Œufs pochés, avocat, sauce hollandaise, salade, paprika fumé",1500],
      ["Gaufres","3 gaufres, fruits et miel ou bananes et chocolat, chantilly",1500],["Pancakes","3 pancakes, fruits et miel ou bananes et chocolat, chantilly",1800],
      ["Œufs au choix + saumon fumé","Œufs brouillés ou au plat",1800],["Œufs Bénédicte, avocat, saumon & toast","Œufs pochés, avocat, sauce hollandaise, salade, paprika fumé",2000],
      ["Le Big Breakfast","Œufs au plat, bacon, saucisses, haricots à la tomate, rosties, champignons, toasts, café et jus pressé",2900],
      ["Brunch à partager (pour deux)","Œufs brouillés, au plat ou omelette, bacon, saucisses, gaufres, viennoiseries, toasts, 2 cafés et 2 jus pressés",4900] ]},
    { t:"Les suppléments", items:[ ["Œuf sur le plat","",200],["Bacon","",300],["Jambon","",300],["Rosties","",300],["Fromage","",400],["Saucisses","",400],["Saumon fumé","",550] ]},
    { t:"Boissons chaudes", items:[ ["Expresso","",350],["Décaféiné","",350],["Thé ou infusion","",450],["Double expresso","",500],["Allongé","",500],["Café noisette","",500],["Cappuccino","",500],["Chocolat chaud","",500] ]},
    { t:"Jus & eau", items:[ ["San Pellegrino 50 cl","",450],["Jus Joker 25 cl","ACE, ananas, banane, multifruit, orange, pomme, poire",500],["San Pellegrino 75 cl","",600],["Jus de fruits frais","",900] ]}
  ]},
  { id:"cocktails", label:"Cocktails", note:"Avec ou sans alcool.", img:"img/boi1.webp", groups:[
    { t:"Mocktails", s:"Sans alcool", items:[
      ["Virgin Mojito","Menthe, citron vert, sirop de canne, eau gazeuse",1000],["Virgin Piña","Ananas, crème de coco, citron vert",1000],["Fresh Basil","Basilic, pêche, ananas, ginger beer, citron vert",1000],
      ["Rosa Bonheur","Violette, banane, menthe, citron vert, girofle, baie rose",1000],["Aimé Panama","Ananas, coco, banane, mangue vanillée, miel, piment, citron vert",1000] ]},
    { t:"Short drinks", items:[
      ["Ti punch","Rhum agricole, citron vert, sirop de canne",1500],["Daïquiri","Rhum blanc, citron vert, sirop de canne",1500],["Margarita","Tequila, triple sec, citron vert",1500],
      ["Caïpirinha","Cachaça, citron vert, sucre de canne",1600],["Cosmopolitan","Vodka, Cointreau, cranberry, citron vert",1600],["Mai Tai","Rhums blanc et ambré, triple sec, orgeat, citron vert",1600],
      ["Espresso Martini","Vodka, liqueur de café, espresso, sirop de noisette",1700],["Negroni","Gin, Campari, vermouth rouge",1700],["Old Fashioned","Bourbon, sirop de canne, touche d'eau pétillante",1700] ]},
    { t:"Long drinks", items:[
      ["Cuba Libre","Rhum ambré, cola, citron vert",1600],["Sex on the Beach","Vodka, crème de pêche, jus d'orange, cranberry",1600],["Gin Fizz","Gin, citron vert, sirop de canne, eau pétillante",1600],
      ["Moscow Mule","Vodka, ginger beer, citron vert",1700],["Mexican Mule","Tequila, ginger beer, citron vert",1700],["London Mule","Gin, ginger beer, citron vert",1700],["Dark & Stormy","Rhum ambré, ginger beer, citron vert",1700],
      ["Mojito","Rhum, menthe fraîche, citron vert, sucre de canne, eau gazeuse",1800],["Piña Colada","Rhums blanc et ambré, liqueur de coco, crème de coco, ananas",1800],
      ["Long Island Ice Tea","Vodka, gin, tequila, rhum, triple sec, citron vert, cola",1800],["Spritz","Prosecco, Aperol, Campari ou St Germain au choix, eau gazeuse",1800],
      ["Porn Star Martini","Vodka, fruit de la passion, vanille, citron vert, prosecco",1800] ]}
  ]},
  { id:"bieres", label:"Bières", img:"img/boi2.webp", groups:[
    { t:"Bières pression", cols:["25 cl","50 cl","Pichet 1,5 L","Girafe 3 L"], items:[
      ["Number One (blonde)","",[500,1000,3000,6000]],["Number One citron","",[500,1000,3000,6000]],["Panaché / Monaco","",[500,1000,3000,6000]],
      ["Havannah ambrée","",[600,1200,3600,7200]],["Havannah blanche","",[600,1200,3600,7200]],["Havannah IPA","",[600,1200,3600,7200]],["Picon bière","",[600,1200,3600,7200]] ]},
    { t:"Bières bouteille 33 cl", items:[
      ["Heineken","Blonde",1100],["Desperados","Blonde",1200],["Paix Dieu","Blonde",1500],["Chouffe","Blanche",1200],["Goudale","Ambrée",1200],["Petit Pas IPA","IPA",1200],
      ["Kasteel Rouge","Rouge",1200],["Guinness","Brune",1500],["Smirnoff Ice","",1200] ]}
  ]},
  { id:"vins", label:"Vins & spiritueux", img:"img/boi3.webp", groups:[
    { t:"Vins", cols:["Verre 12 cl","Bouteille 75 cl"], items:[
      ["Chardonnay","Blanc",[900,4500]],["Petit Loup Chardonnay","Blanc",[900,4500]],["Petit Loup Sauvignon blanc","Blanc",[900,4500]],["Bordeaux moelleux, Domaine du Cheval Blanc","Blanc",[900,4500]],
      ["Villa Maria Sauvignon blanc, Nouvelle-Zélande","Blanc",[null,6500]],
      ["Côtes de Provence","Rosé",[900,4500]],["Pied dans l'eau","Rosé",[900,4500]],["Côtes de Provence Fleur de Prairie","Rosé",[null,6000]],
      ["Bordeaux","Rouge",[900,4500]],["Petit Loup Pinot noir","Rouge",[900,4500]],["Château La Font Neuve, Médoc","Rouge",[1100,null]],["Les Enfants Terribles, Côtes du Rhône","Rouge",[1100,null]],["Château Pizay, Beaujolais","Rouge",[null,6500]],
      ["Prosecco","Bulles",[1200,6000]],["Champagne Feuillatte Brut Réserve","Bulles",[1500,13000]],["Champagne Mumm Cordon Rouge","Bulles",[1800,10000]] ]},
    { t:"Apéritifs & digestifs", items:[
      ["Ricard 4 cl","",1100],["Porto Valdouro 5 cl","",1100],["Martini Bianco 6 cl","",1200],["Martini Rosso 6 cl","",1200],["Malibu 4 cl","",1200],["Limoncello 6 cl","",1200],["Get 27 6 cl","",1200],
      ["Jägermeister 4 cl","",1300],["Jägermeister 4 cl + Red Bull 25 cl","",1600],["Cognac Comte Joseph Tête Rouge 5 cl","",1500],["Poire Williams A. Metz 5 cl","",1500],["Aelred Génépi 5 cl","",1800] ]},
    { t:"Spiritueux", s:"4 cl", items:[
      ["Bombay Original","Gin",1300],["Hendrick's","Gin",1700],["Cuerpo blanc","Rhum",1300],["Cuerpo ambré","Rhum",1300],["Plantation 3 Stars","Rhum",1400],["Plantation Original Dark","Rhum",1400],
      ["Neisson blanc 50°","Rhum",1500],["Neisson brun ESB 50°","Rhum",1500],["Jack Daniel's","Whisky",1400],["Jack Daniel's Honey","Whisky",1400],["Jack Daniel's Gentleman","Whisky",1800],
      ["Johnnie Walker Red Label","Whisky",1400],["Johnnie Walker Black Label","Whisky",1500],["Johnnie Walker Double Black Label","Whisky",1600],["Chivas 12 ans","Whisky",1700],
      ["Absolut","Vodka",1400],["Absolut + Red Bull 25 cl","Vodka",1700],["Agavita Blanco","Tequila",1400],["Olmeca Altos Reposado","Tequila",1800] ]}
  ]},
  { id:"softs", label:"Softs & cafés", groups:[
    { t:"Softs", items:[
      ["Mont-Dore 50 cl","",300],["Mont-Dore 1,5 L","",600],["San Pellegrino 50 cl","",450],["San Pellegrino 75 cl","",600],["Sirop au choix","",200],
      ["Jus Joker 25 cl","ACE, ananas, banane, multifruit, orange, pomme, poire",500],["Jus de fruits frais","",900],["Pepsi Max 33 cl","",500],["7UP 33 cl","",500],
      ["Schweppes Tonic 33 cl","",500],["Schweppes Agrumes 33 cl","",500],["Lipton Ice Tea 33 cl","",500],["Red Bull 25 cl","",600],["Phoenix Ginger Beer 29 cl","",700] ]},
    { t:"Boissons chaudes", items:[ ["Expresso","",350],["Décaféiné","",350],["Thé ou infusion","",450],["Double expresso","",500],["Allongé","",500],["Café noisette","",500],["Cappuccino","",500],["Chocolat chaud","",500] ]}
  ]}
];
