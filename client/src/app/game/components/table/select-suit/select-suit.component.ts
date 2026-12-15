import { Component } from '@angular/core';
import { Suit } from '../../../../models/card'
import { IonButton, IonCol, IonGrid, IonRow, IonText, ModalController } from '@ionic/angular/standalone'
import { TranslatePipe } from '@ngx-translate/core'

@Component({
  selector: 'app-select-suit',
  templateUrl: './select-suit.component.html',
  styleUrls: ['./select-suit.component.scss'],
  imports: [
    IonText,
    TranslatePipe,
    IonGrid,
    IonRow,
    IonCol,
    IonButton
  ]
})
export class SelectSuitComponent {
  constructor(private modalController: ModalController) {}

  async selectSuit(suit: Suit): Promise<void> {
    await this.modalController.dismiss(suit, 'submit')
  }

  async cancel(): Promise<void> {
    await this.modalController.dismiss(undefined, 'cancel')
  }
}
