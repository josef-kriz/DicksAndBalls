import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs'
import { MenuController } from '@ionic/angular/standalone'

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  menuEnabled$ = new ReplaySubject<boolean>(1)

  constructor(private menuController: MenuController) { }

  async showMenu(): Promise<void> {
    if (!await this.menuController.isEnabled('main-menu')) {
      await this.menuController.enable(true, 'main-menu')
      this.menuEnabled$.next(true)
    }

    await this.menuController.open('main-menu')
  }
}
