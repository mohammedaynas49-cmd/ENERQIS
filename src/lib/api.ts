/**
 * Appel API avec identifiants administrateur.
 * En développement la variable ADMIN_PASSWORD est absente côté
 * serveur : l'en-tête est simplement ignoré. En production, il
 * est exigé par le serveur pour toute écriture.
 */
export function adminFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers)
  const pass = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('enerqis_admin_pass') : null
  if (pass) headers.set('x-admin-password', pass)
  return fetch(path, { ...init, headers })
}

/** Mémorise le mot de passe de la session d'administration. */
export function storeAdminPassword(password: string) {
  sessionStorage.setItem('enerqis_admin_pass', password)
}

/** Oublie le mot de passe (déconnexion). */
export function clearAdminPassword() {
  sessionStorage.removeItem('enerqis_admin_pass')
}
