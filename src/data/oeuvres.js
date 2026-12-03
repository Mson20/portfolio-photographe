// Catalogue des œuvres, de la plus récente à la plus ancienne.
// Pour ajouter une toile : mets l'image dans /public/peintures et ajoute une ligne ici.
// description : le texte de ton post Instagram (sans les hashtags)
// insta : le code du post (instagram.com/p/<code>)
// imageFixe : true pour garder l'image d'ici au lieu de la couverture Instagram

export const categories = ['Toutes', 'Animaux', 'Fleurs & paysages', 'Figures', 'Spirituel', 'Personnages', 'Dessins']

const ACR = 'Acrylique sur toile'

export const oeuvres = [
  {
    id: 'lumiere-et-fleur', src: '/peintures/lumiere-et-fleur.jpg', titre: 'Lampe à huile et Karthigai poo', categorie: 'Spirituel', technique: ACR, annee: 2026, insta: 'DgNqqpWxVi6',
    description: `🪔 November 27 - மாவீரர் நாள், Great Heroes’ Day ❤️💛

On November 27, 1982, Lt. Shankar fell, the first of them. Since then, this date has belonged to everyone who gave their life in the Tamil liberation struggle.

That evening, across the homeland and the diaspora, a lamp is lit. Graves are cleaned, blood is given, names are spoken.

November is also when the karthigai poo blooms. Red and yellow, it opens like a flame. It became their flower.

Many of their resting places were razed. But you can destroy a grave, not a memory.

So I painted two hands. One holds the light, the other the flower. What we keep, and what we pass on.

நினைவுகள் அணைவதில்லை - memories never fade.`,
  },
  {
    id: 'chevalier', src: '/peintures/chevalier.jpg', titre: 'Le chevalier', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'DfsIyN_RsaZ',
    description: `He laid down his sword 🗡️. There was no one left to protect…`,
  },
  {
    id: 'tigre-en-marche', imageFixe: true, src: '/peintures/tigre-en-marche.jpg', titre: 'Tigre en marche', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'Dfh2LGExGrE',
    description: `In Tamil culture, the tiger is more than just an animal. It’s the strength, courage and pride of a people. 🐅`,
  },
  {
    id: 'jesus-fleurs', imageFixe: true, src: '/peintures/jesus-fleurs.jpg', titre: 'Jésus, champ de tulipes', categorie: 'Spirituel', technique: ACR, annee: 2026, insta: 'DfafjFtRiET',
    description: `For my 30th painting, I wanted to mark the moment with something special. That’s why I decided to paint Jesus, but not the way we usually see him. Here, he isn’t suffering or solemn: he’s laughing, head tilted toward the sky, eyes closed, simply happy.

He’s surrounded by a field of red, yellow, pink and purple tulips under a wide blue sky. His white robe stands out among all those colors, and a few flowers even bloom in front of him, as if he’s part of the landscape.

With this canvas, I wanted to show a Jesus full of life and light, a simple and sincere joy 🙏🌷`,
    credit: '@je.migueli',
  },
  {
    id: 'biche', src: '/peintures/biche.jpg', titre: 'Biche', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DfQPnJmSmjt',
    description: `🦌🩷`,
  },
  {
    id: 'lys-de-feu', imageFixe: true, src: '/peintures/lys-de-feu.jpg', titre: 'Karthigai poo', categorie: 'Fleurs & paysages', technique: ACR, annee: 2026, insta: 'DfNWGiYRvZ5',
    description: `The Karthigai poo ❤️💛, the national flower of Tamil Eelam, opens every year in the month of Karthigai, when lamps 🪔 are lit in remembrance chose black for absence, for the silence of those who are no longer here. At its centre, the petals rise like flames: the red of sacrifice ❤️, the yellow of the light we keep carrying 💛.

It is a flower that grows in the hardest soil and does not bend. It looks like our people.

This painting is a tribute. One more lamp, lit in November.`,
  },
  {
    id: 'hibiscus', src: '/peintures/hibiscus.jpg', titre: 'Hibiscus', categorie: 'Fleurs & paysages', technique: ACR, annee: 2026, insta: 'DfCy2XKsMl4',
    description: `செம்பருத்தி பூ 🌺`,
  },
  {
    id: 'lapin', src: '/peintures/lapin.jpg', titre: 'Lapin', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'De7VXWQxNe-',
    description: `Yaar indha Muyal kutty …`,
  },
  {
    id: 'thorfinn', src: '/peintures/thorfinn.jpg', titre: 'Thorfinn', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'DezRnh8sZ9L',
    description: `I have no ennemies - Thorfinn`,
  },
  {
    id: 'luffy', src: '/peintures/luffy.jpg', titre: 'Luffy', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'DepEFP5M5aK',
    description: `Painted the man who’s gonna be King of the Pirates 😁🏴‍☠️`,
  },
  {
    id: 'itachi', src: '/peintures/itachi.jpg', titre: 'Itachi', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'DehSpwbMByb',
    description: `He carried the weight of a clan in silence. 🐦‍⬛ - Itachi Uchiha`,
  },
  {
    id: 'dracaufeu', src: '/peintures/dracaufeu.jpg', titre: 'Dracaufeu', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'DecRLxhMXXn',
    description: `Final piece of the Pokémon series 🔥
After Pikachu ⚡ and Squirtle/Carapuce 💧, here comes Charizard/Dracaufeu 🔥, soaring above the flames.`,
  },
  {
    id: 'carapuce', src: '/peintures/carapuce.jpg', titre: 'Carapuce', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'DeUyVIWxEPt',
    description: `Carapuce 🐢💧🌊`,
  },
  {
    id: 'pikachu', src: '/peintures/pikachu.jpg', titre: 'Pikachu', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'DeNJeDNSYdB',
    description: `Back to childhood ⚡ My hand-painted acrylic Pikachu. Who else grew up watching the anime every morning?`,
  },
  {
    id: 'danse-horizon', src: '/peintures/danse-horizon.jpg', titre: 'Danse face à l’horizon', categorie: 'Figures', technique: ACR, annee: 2026, insta: 'DeHvNKKRIvQ',
    description: `She dances for the horizon.
Jasmine in her hair, the sea as her only audience 🌊`,
  },
  {
    id: 'regard-bleu', src: '/peintures/regard-bleu.jpg', titre: 'Regard bleu', categorie: 'Figures', technique: ACR, annee: 2026, insta: 'Dd4Le3MsSrb',
    description: `A gaze as blue as the night around her,
a red that whispers of celebrations long gone.
She isn’t sleeping, she’s dreaming with her eyes open. 🌙`,
    credit: '@artbynishika15',
  },
  {
    id: 'a-la-fenetre', src: '/peintures/a-la-fenetre.jpg', titre: 'À la fenêtre', categorie: 'Figures', technique: ACR, annee: 2026, insta: 'Ddy_iO8MQFh',
    description: `Waiting by the window… 🌌

A red saree 🥻, jasmine 💐 in her hair, and the sky as her only horizon.`,
  },
  {
    id: 'colombe', src: '/peintures/colombe.jpg', titre: 'Colombe', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'Ddo17PHshKG',
    description: `Peace looks like this 🕊️`,
  },
  {
    id: 'panthere', src: '/peintures/panthere.jpg', titre: 'Panthère', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'Ddj4RiGR1d-',
    description: `No unnecessary movement, just a fixed gaze and the patience of a predator. She knows what she wants, and nothing turns her away. 🔥`,
  },
  {
    id: 'petit-oiseau', src: '/peintures/petit-oiseau.jpg', titre: 'Petit oiseau', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DdRs_QjMSrQ',
    description: `What is small in the eyes of the world can be immense in the eyes of the heart 🦜`,
  },
  {
    id: 'papillons', src: '/peintures/papillons.jpg', titre: 'Papillons', categorie: 'Fleurs & paysages', technique: ACR, annee: 2026, insta: 'Dc9CiPcszJ3',
    description: `🦋🌌`,
  },
  {
    id: 'chiot-papillon', src: '/peintures/chiot-papillon.jpg', titre: 'Chiot et papillon', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DcttytdRc27',
    description: `There’s a beauty in this puppy’s eyes, the beauty of first wonder, that moment when the world has no name yet, where every encounter is a total discovery. The butterfly doesn’t know it’s ephemeral, the puppy doesn’t yet know what fear is. Between them, just pure presence. 🐾🦋`,
  },
  {
    id: 'cygne', src: '/peintures/cygne.jpg', titre: 'Cygne', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DcjJkTbsI62',
    description: `Among the lily pads, time slows down.
All that remains is silence, light, and a swan tracing its path. 🦢✨`,
  },
  {
    id: 'orques', src: '/peintures/orques.jpg', titre: 'Orques', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DcborPnsE2g',
    description: `In the blue silence, two shadows drift without a sound, guardians of a world where light still hesitates to descend. 🌊🖤`,
  },
  {
    id: 'spiderman', src: '/peintures/spiderman.jpg', titre: 'Spider-Man', categorie: 'Personnages', technique: ACR, annee: 2026, insta: 'Dbvo1bKs1uj',
    description: `With great power comes great responsibility`,
  },
  {
    id: 'balancoire-lune', src: '/peintures/balancoire-lune.jpg', titre: 'Balançoire sous la lune', categorie: 'Figures', technique: ACR, annee: 2026, insta: 'DbqeWkxMmEY',
    description: `Lost in thought, cradled by the moon 🌙🌸`,
  },
  {
    id: 'roses-lune', src: '/peintures/roses-lune.jpg', titre: 'Roses sous la lune d’or', categorie: 'Fleurs & paysages', technique: ACR, annee: 2026, insta: 'DblQEyjMZJp',
    description: `Under a golden moon, the roses keep watch in silence 🌕🌸`,
  },
  {
    id: 'cheval-de-feu', src: '/peintures/cheval-de-feu.jpg', titre: 'Cheval de feu', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DbgeUaRsFv-',
    description: `A horse born of fire, on a canvas still burning 🔥🐎`,
  },
  {
    id: 'aigle', src: '/peintures/aigle.jpeg', titre: 'Aigle', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DbVaQdnMJUP',
    description: `Freedom in its purest form. 🦅 The eagle doesn’t fly to escape, it flies to rule the sky`,
  },
  {
    id: 'tigre', src: '/peintures/tigre.jpeg', titre: 'Tigre', categorie: 'Animaux', technique: ACR, annee: 2026, insta: 'DavsxImR3Hy',
    description: `Fierce by nature. Calm by choice. Free by right. 🐅🖤`,
  },
  {
    id: 'fleurs-paysage', src: '/peintures/fleurs-paysage.jpeg', titre: 'Branches au clair de lune', categorie: 'Fleurs & paysages', technique: ACR, annee: 2026, insta: 'Dan6rcmRQnI',
    description: `Where the sky bleeds gold into indigo, and the moon watches through branches etched in ink 🌙✨`,
  },
  {
    id: 'coucher-de-soleil', src: '/peintures/coucher-de-soleil.jpeg', titre: 'Coucher de soleil', categorie: 'Fleurs & paysages', technique: ACR, annee: 2026, insta: 'DagHMjchgwq',
    description: `Sunsets are God’s way of showing us that there is beauty in endings`,
  },
  {
    id: 'jesus', src: '/peintures/jesus.jpeg', titre: 'Jésus dans la lumière', categorie: 'Spirituel', technique: ACR, annee: 2026, insta: 'DaTeEQORcYV',
    description: `First step into this new chapter 🎨. I wanted to start with Him, the One who gives meaning to everything else. ✝️`,
  },
  { id: 'oiseau', src: '/peintures/oiseau.jpeg', titre: 'Oiseau', categorie: 'Dessins', technique: 'Crayon graphite' },
  { id: 'papillon-chat', src: '/peintures/papillon-chat.jpeg', titre: 'Papillon & chat', categorie: 'Dessins', technique: 'Crayon graphite' },
]
