import { inject, Injectable } from '@angular/core'
import { ReplaySubject } from 'rxjs'
import { MenuController } from '@ionic/angular/standalone'

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private menuController = inject(MenuController)

  menuEnabled$ = new ReplaySubject<boolean>(1)

  async showMenu(): Promise<void> {
    if (!await this.menuController.isEnabled('main-menu')) {
      await this.menuController.enable(true, 'main-menu')
      this.menuEnabled$.next(true)
    }

    await this.menuController.open('main-menu')
  }
}
