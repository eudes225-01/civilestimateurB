// src/config/production.js
// Variables sans lesquelles le serveur refuse de démarrer en production (NODE_ENV=production).
export function erreursProduction(source = process.env) {
  if (source.NODE_ENV !== 'production') return []
  const erreurs = []
  const admins = String(source.EMAIL_ADMIN || '').split(/[,;\s]+/).filter((a) => a.includes('@'))
  if (!admins.length) erreurs.push('EMAIL_ADMIN est obligatoire en production (une adresse e-mail au moins).')
  const gratuite = /^(oui|true|1|yes)$/i.test(String(source.APP_GRATUITE || '').trim())
  if (!gratuite && source.FEDAPAY_SECRET_KEY && !String(source.FEDAPAY_WEBHOOK_SECRET || '').trim()) {
    erreurs.push('FEDAPAY_WEBHOOK_SECRET est obligatoire en production quand le paiement FedaPay est actif.')
  }
  return erreurs
}
