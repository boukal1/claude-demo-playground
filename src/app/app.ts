import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MissionService } from './mission.service';

/**
 * Composant racine — affiche la liste des missions et permet de basculer leur
 * statut. Utilise `OnPush` : toute mise à jour d'état doit produire une nouvelle
 * référence d'array (voir `CLAUDE.md`).
 */
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  host: {
    class: 'block min-h-screen bg-gray-50 px-4 py-8 font-sans text-gray-800',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly missionService = inject(MissionService);

  /** Flux réactif des missions, exposé au template. */
  readonly missions = this.missionService.missions;

  /**
   * Bascule le statut d'une mission.
   *
   * @param id identifiant stable de la mission à basculer
   */
  onToggle(id: string): void {
    this.missionService.toggleComplete(id);
  }
}
