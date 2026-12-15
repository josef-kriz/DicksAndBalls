import { Routes } from '@angular/router';
import { LeaveGameGuard } from './game/helpers/leave-game.guard'

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'table/main',
    pathMatch: 'full',
  },
  {
    path: 'table/:tableId',
    loadComponent: () =>
      import('./game/game-page.component').then((m) => m.GamePageComponent),
    canDeactivate: [
      LeaveGameGuard,
    ]
  },
]