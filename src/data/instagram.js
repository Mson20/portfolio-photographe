// Synchronisation automatique avec Instagram via Behold (behold.so).
//
// 👉 Colle ici l'URL de ton flux JSON Behold (ex : https://feeds.behold.so/AbCdEf123).
//    Laisse vide pour n'afficher que le catalogue de oeuvres.js.
export const BEHOLD_FEED_URL = 'https://feeds.behold.so/uTPrRBWcOr0zqNDJKZG9'

import { useEffect, useState } from 'react'
import { oeuvres as catalogue } from './oeuvres'

const CACHE_KEY = 'artsbysaam-insta-v1'
const CACHE_MS = 6 * 60 * 60 * 1000 // 6 h : chaque visiteur ne recharge le flux qu'une fois toutes les 6 h

// Code du post Instagram à partir de son lien (…/p/CODE/ ou …/reel/CODE/)
const codeDuLien = url => (url || '').match(/\/(?:p|reel|tv)\/([^/?#]+)/)?.[1]

const imageDuPost = p =>
  p.sizes?.full?.mediaUrl || p.sizes?.large?.mediaUrl || p.thumbnailUrl ||
  (p.mediaType !== 'VIDEO' ? p.mediaUrl : null)

// Titre automatique pour une nouvelle toile : première ligne de la légende, sans emojis
const titreAuto = caption => {
  const ligne = (caption || '').split('\n').map(l => l.trim()).find(Boolean) || ''
  const propre = ligne.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim()
  if (!propre) return 'Nouvelle œuvre'
  return propre.length > 48 ? propre.slice(0, 46).trimEnd() + '…' : propre
}

async function chargerFlux() {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
    if (c && Date.now() - c.t < CACHE_MS) return c.posts
  } catch { /* stockage indisponible */ }

  const res = await fetch(BEHOLD_FEED_URL)
  if (!res.ok) throw new Error('Flux Behold indisponible')
  const data = await res.json()
  const posts = (Array.isArray(data) ? data : data.posts || []).map(p => ({
    code: codeDuLien(p.permalink),
    image: imageDuPost(p),
    caption: p.prunedCaption ?? p.caption ?? '',
    date: p.timestamp,
  })).filter(p => p.code && p.image)

  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), posts })) } catch { /* ignore */ }
  return posts
}

// Fusionne le catalogue (titres, catégories choisis à la main) avec les posts Instagram récents :
// - un post déjà au catalogue prend l'image actuelle d'Instagram (si tu changes la couverture, le site suit),
//   sauf s'il a « imageFixe: true » dans oeuvres.js (image recadrée à la main)
// - un nouveau post apparaît tout seul en tête de galerie, dans « Nouveautés »
function fusionner(posts) {
  const parCode = new Map(posts.map(p => [p.code, p]))
  const connus = new Set(catalogue.map(o => o.insta).filter(Boolean))

  const nouveaux = posts
    .filter(p => !connus.has(p.code))
    .map(p => ({
      id: `insta-${p.code}`,
      src: p.image,
      titre: titreAuto(p.caption),
      categorie: 'Nouveautés',
      technique: 'Acrylique sur toile',
      annee: p.date ? new Date(p.date).getFullYear() : undefined,
      insta: p.code,
      nouveau: true,
    }))

  const misAJour = catalogue.map(o => {
    const p = o.insta && parCode.get(o.insta)
    return p && !o.imageFixe ? { ...o, src: p.image } : o
  })

  return [...nouveaux, ...misAJour]
}

let promesse = null

// Hook React : renvoie la liste des œuvres (catalogue tout de suite, puis version synchronisée)
export function useOeuvres() {
  const [liste, setListe] = useState(catalogue)

  useEffect(() => {
    if (!BEHOLD_FEED_URL) return
    let actif = true
    promesse ??= chargerFlux().catch(err => { console.warn(err); return [] })
    promesse.then(posts => { if (actif && posts.length) setListe(fusionner(posts)) })
    return () => { actif = false }
  }, [])

  return liste
}
