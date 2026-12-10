import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GamePageComponent } from './game-page.component';
import { LeaveGameGuard } from './helpers/leave-game.guard'

const routes: Routes = [
  {
    path: '',
    component: GamePageComponent,
    canDeactivate: [
      LeaveGameGuard,
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GamePageRoutingModule {}
