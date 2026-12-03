// Titres automatiques pour les nouvelles toiles venues d'Instagram.
// Le titre vient du premier hashtag « sujet » du post (#tiger → « Tigre »), jamais de la légende.
// Pour un sujet absent de la liste, ajoute une ligne : motclé: ['Titre', 'Catégorie'].

const SUJETS = {
  // Animaux
  tiger: ['Tigre', 'Animaux'], tigre: ['Tigre', 'Animaux'], lion: ['Lion', 'Animaux'], lioness: ['Lionne', 'Animaux'],
  panther: ['Panthère', 'Animaux'], leopard: ['Léopard', 'Animaux'], cheetah: ['Guépard', 'Animaux'], jaguar: ['Jaguar', 'Animaux'],
  cat: ['Chat', 'Animaux'], kitten: ['Chaton', 'Animaux'], dog: ['Chien', 'Animaux'], puppy: ['Chiot', 'Animaux'],
  wolf: ['Loup', 'Animaux'], fox: ['Renard', 'Animaux'], bear: ['Ours', 'Animaux'], deer: ['Biche', 'Animaux'],
  rabbit: ['Lapin', 'Animaux'], bunny: ['Lapin', 'Animaux'], horse: ['Cheval', 'Animaux'], horseart: ['Cheval', 'Animaux'],
  elephant: ['Éléphant', 'Animaux'], giraffe: ['Girafe', 'Animaux'], zebra: ['Zèbre', 'Animaux'], monkey: ['Singe', 'Animaux'],
  eagle: ['Aigle', 'Animaux'], owl: ['Hibou', 'Animaux'], bird: ['Oiseau', 'Animaux'], parrot: ['Perroquet', 'Animaux'],
  peacock: ['Paon', 'Animaux'], swan: ['Cygne', 'Animaux'], dove: ['Colombe', 'Animaux'], flamingo: ['Flamant rose', 'Animaux'],
  hummingbird: ['Colibri', 'Animaux'], crow: ['Corbeau', 'Animaux'], butterfly: ['Papillon', 'Animaux'],
  orca: ['Orque', 'Animaux'], whale: ['Baleine', 'Animaux'], dolphin: ['Dauphin', 'Animaux'], shark: ['Requin', 'Animaux'],
  turtle: ['Tortue', 'Animaux'], fish: ['Poisson', 'Animaux'], koi: ['Carpe koï', 'Animaux'], jellyfish: ['Méduse', 'Animaux'],
  snake: ['Serpent', 'Animaux'], dragon: ['Dragon', 'Animaux'], unicorn: ['Licorne', 'Animaux'], cow: ['Vache', 'Animaux'],
  // Fleurs & paysages
  sunset: ['Coucher de soleil', 'Fleurs & paysages'], sunrise: ['Lever de soleil', 'Fleurs & paysages'],
  moon: ['Clair de lune', 'Fleurs & paysages'], moonpainting: ['Clair de lune', 'Fleurs & paysages'], nightsky: ['Ciel de nuit', 'Fleurs & paysages'],
  galaxy: ['Galaxie', 'Fleurs & paysages'], ocean: ['Océan', 'Fleurs & paysages'], sea: ['Mer', 'Fleurs & paysages'],
  beach: ['Plage', 'Fleurs & paysages'], mountain: ['Montagne', 'Fleurs & paysages'], mountains: ['Montagnes', 'Fleurs & paysages'],
  forest: ['Forêt', 'Fleurs & paysages'], tree: ['Arbre', 'Fleurs & paysages'], waterfall: ['Cascade', 'Fleurs & paysages'],
  lake: ['Lac', 'Fleurs & paysages'], river: ['Rivière', 'Fleurs & paysages'], landscape: ['Paysage', 'Fleurs & paysages'],
  rose: ['Rose', 'Fleurs & paysages'], roses: ['Roses', 'Fleurs & paysages'], sunflower: ['Tournesol', 'Fleurs & paysages'],
  lotus: ['Lotus', 'Fleurs & paysages'], tulip: ['Tulipes', 'Fleurs & paysages'], tulips: ['Tulipes', 'Fleurs & paysages'],
  hibiscus: ['Hibiscus', 'Fleurs & paysages'], lily: ['Lys', 'Fleurs & paysages'], orchid: ['Orchidée', 'Fleurs & paysages'],
  sakura: ['Cerisier en fleurs', 'Fleurs & paysages'], cherryblossom: ['Cerisier en fleurs', 'Fleurs & paysages'],
  karthigaipoo: ['Karthigai poo', 'Fleurs & paysages'], flower: ['Fleur', 'Fleurs & paysages'], flowers: ['Fleurs', 'Fleurs & paysages'],
  // Spirituel
  jesus: ['Jésus', 'Spirituel'], christ: ['Jésus', 'Spirituel'], mary: ['Vierge Marie', 'Spirituel'], virginmary: ['Vierge Marie', 'Spirituel'],
  angel: ['Ange', 'Spirituel'], cross: ['Croix', 'Spirituel'], church: ['Église', 'Spirituel'], prayer: ['Prière', 'Spirituel'],
  ganesh: ['Ganesh', 'Spirituel'], ganesha: ['Ganesh', 'Spirituel'], murugan: ['Murugan', 'Spirituel'], shiva: ['Shiva', 'Spirituel'],
  buddha: ['Bouddha', 'Spirituel'], diya: ['Lampe à huile', 'Spirituel'], candle: ['Bougie', 'Spirituel'],
  // Figures
  woman: ['Portrait de femme', 'Figures'], girl: ['Jeune fille', 'Figures'], portrait: ['Portrait', 'Figures'],
  saree: ['Femme en sari', 'Figures'], dancer: ['Danseuse', 'Figures'], dance: ['Danse', 'Figures'],
  // Personnages
  pokemon: ['Pokémon', 'Personnages'], pikachu: ['Pikachu', 'Personnages'], squirtle: ['Carapuce', 'Personnages'],
  carapuce: ['Carapuce', 'Personnages'], charizard: ['Dracaufeu', 'Personnages'], dracaufeu: ['Dracaufeu', 'Personnages'],
  bulbasaur: ['Bulbizarre', 'Personnages'], luffy: ['Luffy', 'Personnages'], zoro: ['Zoro', 'Personnages'], onepiece: ['One Piece', 'Personnages'],
  naruto: ['Naruto', 'Personnages'], sasuke: ['Sasuke', 'Personnages'], itachi: ['Itachi', 'Personnages'], kakashi: ['Kakashi', 'Personnages'],
  goku: ['Goku', 'Personnages'], vegeta: ['Vegeta', 'Personnages'], thorfinn: ['Thorfinn', 'Personnages'], gojo: ['Gojo', 'Personnages'],
  tanjiro: ['Tanjiro', 'Personnages'], spiderman: ['Spider-Man', 'Personnages'], batman: ['Batman', 'Personnages'],
  ironman: ['Iron Man', 'Personnages'], knight: ['Le chevalier', 'Personnages'], samurai: ['Samouraï', 'Personnages'],
}

// Hashtags qui ne disent rien du sujet
const GENERIQUES = new Set(`art arts artist artists artwork artworks acrylic acrylics acrylicpainting acrylicpaintings acrylicart
paint paints painting paintings painter canvas canvasart drawing drawings sketch illustration fyp foryou foryoupage viral
reels reel explore instaart artoftheday artistsoninstagram emergentartist emergingartist contemporaryart modernart
handmade homemade creative creativity colors colours color colour inspiration beautiful love nature natureart
skypainting skyscape flowerpaintings flowerart paintingart abstract fineart artgallery gallery tamil saam`.split(/\s+/))

const normaliser = h => (h || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '')

// Renvoie { titre, categorie } à partir des hashtags d'un post
export function titreDepuisHashtags(hashtags = []) {
  const tags = hashtags.map(normaliser).filter(Boolean)

  for (const t of tags) {
    if (SUJETS[t]) return { titre: SUJETS[t][0], categorie: SUJETS[t][1] }
  }
  // Un sujet inconnu (souvent un nom de personnage) : on le garde, en le mettant en forme
  const autre = tags.find(t => !GENERIQUES.has(t) && t.length > 2 && !/^\d+$/.test(t))
  if (autre) return { titre: autre.charAt(0).toUpperCase() + autre.slice(1), categorie: 'Nouveautés' }

  return { titre: 'Sans titre', categorie: 'Nouveautés' }
}
