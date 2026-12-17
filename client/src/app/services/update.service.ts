import { inject, Injectable } from '@angular/core'
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker'
import { AlertController } from '@ionic/angular/lazy'
import { TranslateService } from '@ngx-translate/core'
import { filter, forkJoin, lastValueFrom, Subject } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class UpdateService {
  private alertController = inject(AlertController)
  private translateService = inject(TranslateService)
  private updates = inject(SwUpdate)

  updateAvailable$ = new Subject<boolean>()

  constructor() {
    const updates = this.updates

    if (updates.isEnabled) {
      updates.versionUpdates
        .pipe(
          filter((event): event is VersionReadyEvent => event.type === 'VERSION_READY')
        ).subscribe(async (event) => {

        if (event.currentVersion.hash !== event.latestVersion.hash) {
          this.updateAvailable$.next(true)
          await this.showUpdateAlert()
        }
      })
    }
  }

  async showUpdateAlert(): Promise<void> {
    const [header, message, cancelText, submitText] = await lastValueFrom(
      forkJoin([
        this.translateService.get('Main.new_version_available'),
        this.translateService.get('Main.new_version_message'),
        this.translateService.get('Main.new_version_cancel'),
        this.translateService.get('Main.new_version_submit'),
      ])
    )

    const alert = await this.alertController.create({
      header,
      message,
      buttons: [
        {
          text: cancelText,
          role: 'cancel',
        },
        {
          text: submitText,
          role: 'submit',
        },
      ],
    })

    await alert.present()
    const { role } = await alert.onWillDismiss()

    if (role === 'submit') {
      await this.updates.activateUpdate()
      window.location.reload()
    }
  }
}
