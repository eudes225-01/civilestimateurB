// data/prix.js
// Base de prix RPR 27.0 (septembre 2026) — marché du Bénin.
// Source de vérité unique du projet (backend + frontend).
// Champs : code (identifiant interne), designation, unite, bi (prix unitaire de référence, hors bénéfice),
// sac (prix du sac de ciment), rpr (code complet de l'article du répertoire),
// inclut (composants compris dans un prix composé).
// bi = borne inférieure du répertoire (TTC si l'article est soumis à TVA, HT s'il est exonéré). K ne s'applique qu'au total, à la fin.
// estime = true : poste sans article retenu dans le RPR 27.0 ; montant conservé de la base précédente, à confirmer.
// Les périmètres « inclut » sont déduits des libellés : à valider.

export const PRIX_VERSION = 'RPR 27.0'
export const PRIX_DATE = '2026-09'

const PRIX_SOURCE = [
  // ── Terrassement ────────────────────────────────────────────────────────────
  { code: '6019…1875', designation: 'Fouille en rigole (sol meuble)',          unite: 'm3',  rpr: '6019 3326 244 1875', bi: 2300,   sac: null  },
  { code: 'fouille_dure', designation: 'Fouille en rigole (sol dur / latérite)',  unite: 'm3',  estime: true, bi: 7200,   sac: null  },

  // ── Béton ────────────────────────────────────────────────────────────────────
  { code: '6019…1198', designation: 'Béton de propreté 150 kg/m³ — prix composé : ciment + granulats + mise en œuvre',            unite: 'm3',  rpr: '6019 3326 244 1198', bi: 60000,  sac: null, inclut: ['beton','ciment','granulats','mo']  },
  { code: 'forme_dallage', designation: 'Forme de dallage en béton — tarif repris du B.P. (estimé)',                           unite: 'm3',  bi: 62000,  sac: null, estime: true, inclut: ['beton','ciment','granulats','mo'] },
  { code: '6019…1195', designation: 'Béton armé 350 kg/m³ (fondations) — prix composé COMPLET : béton + acier façonné/posé + mise en œuvre',       unite: 'm3',  rpr: '6019 3326 244 1195', bi: 148000, sac: null, inclut: ['beton','ciment','granulats','acier','coffrage','mo']  },
  { code: '6019…2376', designation: 'Dalle pleine BA 350 kg/m³ — prix composé COMPLET : béton + acier + coffrage de sous-face + mise en œuvre',              unite: 'm3',  rpr: '6019 3326 244 2376', bi: 193050, sac: null, inclut: ['beton','ciment','granulats','acier','coffrage','mo']  },

  // ── Granulats (Lot B) ──────────────────────────────────────────────────────────
  // Articles identifiés dans le RPR 27.0 ; leurs prix ne sont pas des estimations de marché.
  { code: 'sable',     designation: 'Sable de rivière/carrière (granulat béton) — poste séparé : mode décomposé', unite: 'm3', rpr: '2222 1111 125 1111', bi: 8200, sac: null },
  { code: 'gravier',   designation: 'Gravier concassé (granulat béton) — poste séparé : mode décomposé',          unite: 'm3', rpr: '6019 3326 244 1924', bi: 28800, sac: null },

  // ── Coffrage (Lot B) ───────────────────────────────────────────────────────────
  // Prix MOYENS par défaut (estime: true) : estimations de marché au Bénin, non issues du barème RPR — à ajuster selon le terrain.
  { code: 'coffrage_poteau', designation: 'Coffrage poteau (bois, façonnage + pose + dépose) — poste séparé : mode décomposé', unite: 'm2', bi: 7000, sac: null, estime: true },
  { code: 'coffrage_poutre', designation: 'Coffrage poutre (bois, façonnage + pose + dépose) — poste séparé : mode décomposé', unite: 'm2', bi: 7000, sac: null, estime: true },
  { code: 'coffrage_dalle',  designation: 'Coffrage dalle SUSPENDUE, sous-face (étaiement + panneaux) — poste séparé : mode décomposé',  unite: 'm2', bi: 6000, sac: null, estime: true },

  { code: 'coffrage_voile', designation: 'Coffrage voile, 2 faces (bois, façonnage + pose + dépose) — poste séparé : mode décomposé', unite: 'm2', bi: 7500, sac: null, estime: true },

  // ── Plomberie & assainissement (plan de plomberie) ───────────────────────────
  // Prix MOYENS par défaut (estime: true) : estimations de marché au Bénin, non issues du barème RPR — à ajuster selon le terrain.
  // attend des prix de marché (fourni + posé). Laissés à 0 pour que l'absence
  // de prix reste visible dans le DQE.
  { code: 'san_wc',        designation: 'WC (fourni + posé)',                       unite: 'u',  rpr: '6229 1111 111 1256', bi: 87590, sac: null },
  { code: 'san_lavabo',    designation: 'Lavabo / vasque (fourni + posé)',          unite: 'u',  rpr: '6229 1111 111 1215', bi: 46090, sac: null },
  { code: 'san_douche',    designation: 'Douche (fournie + posée)',                 unite: 'u',  bi: 120000, sac: null, estime: true },
  { code: 'san_baignoire', designation: 'Baignoire (fournie + posée)',              unite: 'u',  bi: 150000, sac: null, estime: true },
  { code: 'san_evier',     designation: 'Évier (fourni + posé)',                    unite: 'u',  bi: 70000, sac: null, estime: true },
  { code: 'san_autre',     designation: 'Autre appareil sanitaire (fourni + posé)', unite: 'u',  bi: 50000, sac: null, estime: true },
  { code: 'canal_ef',      designation: 'Canalisation eau froide (fournie + posée)',   unite: 'ml', bi: 2500, sac: null, estime: true },
  { code: 'canal_ec',      designation: 'Canalisation eau chaude (fournie + posée)',   unite: 'ml', bi: 3500, sac: null, estime: true },
  { code: 'canal_aep',     designation: 'Canalisation adduction eau potable',          unite: 'ml', bi: 2500, sac: null, estime: true },
  { code: 'canal_eu',      designation: 'Canalisation eaux usées (fournie + posée)',   unite: 'ml', bi: 5500, sac: null, estime: true },
  { code: 'canal_ev',      designation: 'Canalisation eaux vannes (fournie + posée)',  unite: 'ml', bi: 6500, sac: null, estime: true },
  { code: 'canal_ep',      designation: 'Canalisation eaux pluviales (fournie + posée)', unite: 'ml', bi: 6000, sac: null, estime: true },
  { code: 'regard',        designation: 'Regard de visite (fourni + posé)',            unite: 'u',  bi: 45000, sac: null, estime: true },

  // ── Électricité (plan d'électricité) — prix moyens par défaut (estime: true) ─────────────
  { code: 'elec_point_lum',  designation: 'Point lumineux (fourni + posé)',              unite: 'u', bi: 15000, sac: null, estime: true },
  { code: 'elec_commande',   designation: 'Appareillage de commande (fourni + posé)',    unite: 'u', bi: 6000, sac: null, estime: true },
  { code: 'elec_prise16',    designation: 'Prise de courant 16 A (fournie + posée)',     unite: 'u', bi: 7500, sac: null, estime: true },
  { code: 'elec_prise_spec', designation: 'Prise spécialisée / circuit dédié',           unite: 'u', bi: 15000, sac: null, estime: true },
  { code: 'elec_rj45',       designation: 'Prise RJ45 / VDI (fournie + posée)',          unite: 'u', bi: 8000, sac: null, estime: true },
  { code: 'elec_tableau',    designation: 'Tableau électrique TGBT / TD (fourni + posé)', unite: 'u', bi: 180000, sac: null, estime: true },

  // ── Maçonnerie ───────────────────────────────────────────────────────────────
  { code: '6019…2241', designation: 'Maçonnerie agglos creux 15 (élévation) — prix composé : blocs + mortier de pose + main-d’œuvre',  unite: 'm2',  rpr: '6019 3326 244 2241', bi: 7680,   sac: null  },

  // ── Enduit / peinture ────────────────────────────────────────────────────────
  { code: 'enduit',    designation: 'Enduit mortier de ciment (2 faces)',      unite: 'm2',  estime: true, bi: 3800,   sac: null  },
  { code: '6019…2812', designation: 'Peinture acrylique sur enduit',           unite: 'm2',  rpr: '6019 3326 244 2812', bi: 3200,   sac: null  },

  // ── Ferraillage ──────────────────────────────────────────────────────────────
  { code: 'acierHA',   designation: 'Aciers HA — fourniture + façonnage + pose (poste séparé : mode décomposé, ou planchers à corps creux)',            unite: 'kg',  estime: true, bi: 950,    sac: null  },

  // ── Ciment (prix au sac 50 kg) ───────────────────────────────────────────────
  { code: 'ciment50',  designation: 'Ciment CEM II 32.5 (sac 50 kg) — fourniture seule, poste séparé : mode décomposé (béton)',          unite: 'sac', rpr: '6019 3326 244 1423', bi: 4000,   sac: 4000  },
  { code: 'ciment42',  designation: 'Ciment CEM I 42.5 (sac 50 kg)',           unite: 'sac', estime: true, bi: 7200,   sac: 7200  },

  // ── Menuiserie (indicatif) ───────────────────────────────────────────────────
  { code: 'porte90',   designation: 'Porte isoplane 90×210 (fournie+posée)',   unite: 'u',   rpr: '6229 1111 111 1225', bi: 49460,  sac: null  },
  { code: 'fenetre',   designation: 'Fenêtre alu 120×120 (fournie+posée)',     unite: 'u',   rpr: '6019 3326 244 1796', bi: 66672,  sac: null  },

  // ── Carrelage (indicatif) ────────────────────────────────────────────────────
  { code: 'carrelage', designation: 'Carrelage grès cérame (pose incluse)',    unite: 'm2',  rpr: '6229 1111 111 1273', bi: 24000,  sac: null  },

  // ── Toiture / couverture (charpente + couverture posées) ──────────────────────
  { code: 'toit_bac',      designation: 'Couverture tôle bac aluzinc + charpente bois', unite: 'm2', estime: true, bi: 9500,  sac: null },
  { code: 'toit_tuiles',   designation: 'Couverture tuiles + charpente bois',           unite: 'm2', estime: true, bi: 19000, sac: null },
  { code: 'toit_shingle',  designation: 'Couverture bardeaux bitumés (shingle)',        unite: 'm2', estime: true, bi: 13500, sac: null },
  { code: 'toit_terrasse', designation: 'Toit-terrasse — étanchéité multicouche',       unite: 'm2', rpr: '6229 1111 111 1168', bi: 15450, sac: null },
  // Accessoires (plan de toiture) — prix moyens par défaut (estime: true)
  { code: 'toit_faitiere', designation: 'Faîtière (fournie + posée)',                   unite: 'ml', bi: 4500, sac: null, estime: true },
  { code: 'toit_noue',     designation: 'Noue (fournie + posée)',                       unite: 'ml', bi: 6000, sac: null, estime: true },
  { code: 'toit_cheneau',  designation: 'Chéneau / gouttière (fourni + posé)',          unite: 'ml', rpr: '6229 1111 111 1199', bi: 7760, sac: null },

  // ── Terrassement complémentaire (moteur v2) ─────────────────────────────────
  { code: 'fouille_pm',   designation: 'Fouille en pleine masse (engin)',                 unite: 'm3', rpr: '6019 3326 244 1676', bi: 4000,   sac: null },
  { code: 'evacuation_deblais', designation: 'Évacuation des déblais (chargement + transport)', unite: 'm3', estime: true, bi: 2500, sac: null },
  // Remblai d'apport (nouveau poste, distinct de l'ancien "remblai" unique) : article identifié dans le RPR 27.0.
  { code: 'remblai_apport',     designation: 'Remblai — apport de matériau + compactage',    unite: 'm3', rpr: '6229 1111 111 1128', bi: 9580, sac: null },

  // ── Fondations complémentaires (semelles isolées / radier) ──────────────────
  { code: 'radier',       designation: 'Radier général BA 350 kg/m³ — prix composé COMPLET : béton + acier + mise en œuvre',                     unite: 'm3', estime: true, bi: 160000, sac: null, inclut: ['beton','ciment','granulats','acier','coffrage','mo'] },
  { code: 'banche',       designation: 'Gros béton banché (cyclopéen) — prix composé (matériaux + main-d’œuvre)',                   unite: 'm3', estime: true, bi: 95000,  sac: null },
  { code: 'moellons',     designation: 'Maçonnerie de moellons en fondation — prix composé (moellons + mortier + main-d’œuvre)',             unite: 'm3', estime: true, bi: 45000,  sac: null },
  { code: 'arase',        designation: 'Arase étanche (chape hydrofuge)',                 unite: 'm2', estime: true, bi: 3500,   sac: null },
  { code: 'herisson',     designation: 'Hérissonnage en pierres sèches',                  unite: 'm2', estime: true, bi: 2500,   sac: null },

  // ── Structure en élévation (ossature poteaux-poutres) ───────────────────────
  { code: 'ba_elevation', designation: 'Béton armé en élévation 350 kg/m³ (poteaux/poutres/linteaux/chaînages/voiles) — prix composé COMPLET : béton + acier + coffrage + mise en œuvre', unite: 'm3', rpr: '6019 3326 244 1195', bi: 148000, sac: null, inclut: ['beton','ciment','granulats','acier','coffrage','mo'] },

  // ── Planchers par type ───────────────────────────────────────────────────────
  { code: 'plancher_h15', designation: 'Plancher corps creux 15+5 — prix composé : poutrelles + entrevous + béton de nervures et de table + mise en œuvre ; HORS acier/treillis et hors étaiement',  unite: 'm2', rpr: '6019 3326 244 2373', bi: 33040, sac: null, inclut: ['beton','ciment','granulats','mo','entrevous','poutrelles'] },
  { code: 'plancher_h20', designation: 'Plancher corps creux 20+5 — prix composé : poutrelles + entrevous + béton de nervures et de table + mise en œuvre ; HORS acier/treillis et hors étaiement',  unite: 'm2', rpr: '6019 3326 244 2374', bi: 34570, sac: null, inclut: ['beton','ciment','granulats','mo','entrevous','poutrelles'] },
  { code: 'dalle_tp',     designation: 'Dalle sur terre-plein (béton légèrement armé) — prix composé : béton + treillis + mise en œuvre ; AUCUN coffrage de sous-face',   unite: 'm3', estime: true, bi: 145000, sac: null, inclut: ['beton','ciment','granulats','acier','mo'] },

  // ── Maçonnerie par type de mur ───────────────────────────────────────────────
  { code: 'mur_brique10', designation: 'Cloison brique creuse 10 (élévation) — prix composé : briques + mortier de pose + main-d’œuvre',            unite: 'm2', estime: true, bi: 6500,   sac: null },
  { code: 'mur_agglo10',  designation: 'Maçonnerie agglos creux 10 (élévation) — prix composé : blocs + mortier de pose + main-d’œuvre',          unite: 'm2', estime: true, bi: 7000,   sac: null },
  { code: 'mur_agglo20',  designation: 'Maçonnerie agglos creux 20 — porteur (élévation) — prix composé : blocs + mortier de pose + main-d’œuvre',unite: 'm2', rpr: '6019 3326 244 2242', bi: 12010,  sac: null },

  // ── Enduits intérieur / extérieur (prix distincts) ───────────────────────────
  { code: 'enduit_int',   designation: 'Enduit intérieur au mortier de ciment',           unite: 'm2', rpr: '6019 3326 244 1752', bi: 4000,   sac: null },
  { code: 'enduit_ext',   designation: 'Enduit extérieur au mortier de ciment',           unite: 'm2', rpr: '6019 3326 244 1753', bi: 4400,   sac: null },

  // ── Moteur v3 : postes nécessaires au mode DÉCOMPOSÉ, au soubassement et aux planchers précis ──
  // Prix MOYENS par défaut (estime: true), non issus du barème RPR : à confirmer / ajuster par l'utilisateur.
  { code: 'beton_mo',          designation: 'Béton — mise en œuvre seule (malaxage, coulage, vibration ; hors ciment, granulats, acier, coffrage)', unite: 'm3', bi: 20000, sac: null, estime: true, inclut: ['mo'] },
  { code: 'mur_soubassement',  designation: 'Maçonnerie de soubassement (agglos, fournie + posée) — prix composé',   unite: 'm2', bi: 10500, sac: null, estime: true, inclut: ['bloc','mortier','mo'] },
  { code: 'enduit_hydrofuge',  designation: 'Enduit hydrofuge de soubassement (fourni + posé)',                        unite: 'm2', bi: 5000,  sac: null, estime: true },
  { code: 'coffrage_rive',     designation: 'Coffrage de rive de dalle (bois, façonnage + pose + dépose) — poste séparé : mode décomposé', unite: 'm2', bi: 7000, sac: null, estime: true },
  { code: 'faux_plafond',      designation: 'Faux plafond / finition de sous-face de plancher (fourni + posé)',        unite: 'm2', bi: 8000,  sac: null, estime: true },
]

// Les prix RPR sont TTC pour les articles taxables et HT pour les articles exonérés.
// La liste du moteur démarre taxable par défaut ; l'exonération peut être renseignée
// explicitement sur un article ou ajustée dans l'onglet Prix du frontend.
export const PRIX = PRIX_SOURCE.map((p) => ({ ...p, assujettiTVA: p.assujettiTVA !== false }))
