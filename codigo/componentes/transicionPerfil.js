export const EVENTO_TRANSICION_PERFIL = 'perfil-transition-request'

export function solicitarTransicionPerfil(destino) {
  window.dispatchEvent(new CustomEvent(EVENTO_TRANSICION_PERFIL, { detail: { destino } }))
}
