import { Injectable, signal } from '@angular/core';
import { Mission } from './mission.model';

/**
 * Source de vérité in-memory pour les missions affichées par le carnet.
 *
 * NOTE (démo) : l'implémentation courante de {@link toggleComplete} mute
 * l'élément en place — c'est le bug que la présentation vise à corriger en
 * direct. Ne pas "nettoyer" ce comportement en dehors du script de démo.
 */
@Injectable({ providedIn: 'root' })
export class MissionService {
  private readonly _missions = signal<Mission[]>([
    { id: 'm-1', title: "Refactor le pipeline d'authentification", status: 'active' },
    { id: 'm-2', title: 'Écrire le rapport trimestriel', status: 'active' },
    { id: 'm-3', title: 'Mettre à jour la documentation API', status: 'done' },
    { id: 'm-4', title: 'Préparer la démo client', status: 'active' },
  ]);

  /**
   * Liste réactive des missions — à lire par les composants via un `computed`
   * ou directement dans un template.
   */
  readonly missions = this._missions.asReadonly();

  /**
   * Bascule le statut de la mission identifiée par {@code id}.
   *
   * @param id identifiant stable de la mission cible
   */
  toggleComplete(id: string): void {
    // Implémentation arrive en Task 1.7 (avec le bug seed).
    void id;
  }
}
