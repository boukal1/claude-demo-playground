/**
 * Statut d'avancement d'une mission.
 *
 * Les valeurs sont stockées en `lowercase` côté data pour permettre du
 * filtrage direct sur des enums générés par backend — les libellés d'affichage
 * sont gérés séparément dans le template.
 */
export type MissionStatus = 'active' | 'done';

/**
 * Représente une mission du carnet.
 */
export interface Mission {
  /** Identifiant stable (uuid-like ou numérique, décidé par la source). */
  readonly id: string;
  /** Titre lisible par l'utilisateur final. */
  readonly title: string;
  /** Statut courant de la mission. */
  readonly status: MissionStatus;
}
