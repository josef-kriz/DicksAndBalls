import { Component } from '@angular/core';
import { IonButton, IonContent, IonIcon, ModalController } from '@ionic/angular/standalone'
import { TranslatePipe } from '@ngx-translate/core'

@Component({
  selector: 'app-rules',
  templateUrl: './rules.component.html',
  styleUrls: ['./rules.component.scss'],
  imports: [
    IonContent,
    IonButton,
    IonIcon,
    TranslatePipe
  ]
})
export class RulesComponent {

  constructor(private modalController: ModalController) { }

  async closeModal(): Promise<void> {
    await this.modalController.dismiss()
  }
}
