import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core'
import { Card, getCardsAssetNumber, Suit } from '../../../../models/card'
import { DomSanitizer, SafeStyle } from '@angular/platform-browser'
import { GameService } from '../../../game.service'
import { AddPlayerMessage, PlayersTurnMessage } from '../../../../models/message'
import { PlayerAction } from '../../../../models/player-action'
import { SelectSuitComponent } from '../select-suit/select-suit.component'
import { SettingsService } from '../../../../settings/settings.service'
import { focusOnAlertInput } from '../../../../util/helpers'
import { TranslatePipe, TranslateService } from '@ngx-translate/core'
import { forkJoin, lastValueFrom, of } from 'rxjs'
import { animate, animateChild, query, stagger, style, transition, trigger } from '@angular/animations'
import { AlertController, IonButton, IonCol, IonGrid, IonIcon, IonRow, ModalController } from '@ionic/angular/standalone'
import { NgForOf, NgIf } from '@angular/common'

interface CardWithBackground extends Card {
  background: SafeStyle
}

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss'],
  animations: [
    trigger('cardAnimations', [
      transition(':enter', [
        query('@enterLeaveAnimation', [
          stagger(250, animateChild()),
        ]),
      ]),
    ]),
    trigger('enterLeaveAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(100%)' }),
        animate('250ms', style({ opacity: 1, transform: 'translateX(0)' })),
      ]),
      transition(':leave', [
        animate('300ms', style({ opacity: 0, transform: 'translateY(-100%)' })),
      ]),
    ]),
  ],
  imports: [
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonIcon,
    TranslatePipe,
    NgIf,
    NgForOf
  ]
})
export class CardsComponent implements OnChanges {
  @Input() participating?: boolean
  @Input() gameActive?: boolean
  @Input() cards?: Card[]
  @Input() playerName?: string
  @Input() playerOnTurn?: string
  @Input() isWinner?: boolean
  @Input() isLoser?: boolean
  @Input() isSkippingTurn?: boolean
  @Input() shouldDraw?: number
  @Input() playersCount?: number
  @Output() nameChange: EventEmitter<string> = new EventEmitter()

  cardType = 'single-headed'
  showCards = false
  cardsWithBackgrounds?: CardWithBackground[]

  constructor(
    private alertController: AlertController,
    private gameService: GameService,
    private modalController: ModalController,
    private sanitizer: DomSanitizer,
    private settingsService: SettingsService,
    private translateService: TranslateService,
  ) {
    this.settingsService.getCardType().subscribe(type => {
      this.cardType = type
      this.cardsWithBackgrounds = this.cards?.map((card: Card) => ({
        ...card,
        background: this.getCardUrl(card),
      }))
    })
  }

  async ngOnChanges(changes: SimpleChanges): Promise<void> {
    if (changes.participating || changes.gameActive || changes.isWinner || changes.isLoser) {
      this.showCards = this.shouldShowCards()
    }
    if (changes.cards) {
      this.cardsWithBackgrounds = this.cards?.map((card: Card) => ({
        ...card,
        background: this.getCardUrl(card),
      }))

      if (await this.settingsService.getSounds() && changes.cards.currentValue && changes.cards.previousValue) {
        const cardsDrawn = changes.cards.currentValue?.length - changes.cards.previousValue?.length
        if (cardsDrawn > 0 && cardsDrawn < 4) {
          const audio = new Audio('assets/sounds/card_draw.mp3')
          await audio.play()
        }
      }
    }
  }

  shouldShowCards(): boolean {
    if (!this.participating) {
      return false
    }
    if (this.gameActive) {
      return true
    }
    return !!(this.isWinner || this.isLoser)
  }

  async joinGame(): Promise<void> {
    try {
      const playerName = await this.askForName()
      const message: AddPlayerMessage = {
        type: 'add_player',
        player: playerName,
      }

      this.gameService.sendMessage(message, (result: string) => {
        if (result !== 'success') {
          this.showErrorAlert(result)
        } else {
          this.nameChange.emit(playerName)
          this.settingsService.setPlayerName(playerName)
        }
      })
    } catch (e) {
      if (e instanceof Error && e.message !== 'cancelled') await this.showErrorAlert(e.message)
    }
  }

  trackByCard(_: number, card: CardWithBackground): string {
    return `${card.suit}${card.value}`
  }

  async playCard(card: Card): Promise<void> {
    // remove properties extended from the Card interface
    const pureCard = {
      suit: card.suit,
      value: card.value,
    }

    if (
      this.gameActive &&
      !this.isSkippingTurn &&
      this.playerOnTurn === this.playerName &&
      this.shouldDraw === 0 &&
      pureCard.value === 'Queen'
    ) {
      const changeColorTo = await this.askForSuit()
      if (changeColorTo) {
        this.sendPlayerAction({
          action: 'card_played',
          card: pureCard,
          changeColorTo,
        })
      }
    } else {
      this.sendPlayerAction({
        action: 'card_played',
        card: pureCard,
      })
    }
  }

  private getCardUrl(card: Card): SafeStyle {
    return this.sanitizer.bypassSecurityTrustStyle(`url("assets/cards/${this.cardType}/${getCardsAssetNumber(card)}.png")`)
  }

  private async askForName(): Promise<string> {
    const [header, message, placeholder, cancelText, joinText, noNameGivenText] = await lastValueFrom(forkJoin([
      this.translateService.get('Game.choose_name'),
      this.translateService.get('Game.choose_name_description'),
      this.translateService.get('Game.choose_name_placeholder'),
      this.translateService.get('cancel'),
      this.translateService.get('Game.join_game'),
      this.translateService.get('Game.no_name_given'),
    ]))

    const alert = await this.alertController.create({
      header,
      message,
      inputs: [
        {
          name: 'name',
          type: 'text',
          placeholder,
          value: await this.settingsService.getPlayerName(),
        },
      ],
      buttons: [
        {
          text: cancelText,
          role: 'cancel',
        },
        {
          text: joinText,
          role: 'submit',
        },
      ],
    })

    await alert.present()

    focusOnAlertInput(alert)

    const dismiss = await alert.onWillDismiss()

    if (
      dismiss &&
      dismiss.role === 'submit' &&
      dismiss.data &&
      dismiss.data.values &&
      typeof dismiss.data.values.name === 'string'
    ) {
      if (dismiss.data.values.name.length === 0) throw new Error(noNameGivenText)
      return dismiss.data.values.name
    } else throw new Error('cancelled')
  }

  private async showErrorAlert(message?: string): Promise<void> {
    const [rejectedText, header, text, translatedMessage] = await lastValueFrom(forkJoin([
      this.translateService.get('Game.rejected_user_name'),
      this.translateService.get('Game.invalid_name'),
      this.translateService.get('ok'),
      message ? this.translateService.get(message) : of(undefined),
    ]))

    const alert = await this.alertController.create({
      header,
      message: translatedMessage ?? rejectedText,
      buttons: [
        {
          text,
        },
      ],
    })

    await alert.present()
  }

  private sendPlayerAction(action: PlayerAction): void {
    const message: PlayersTurnMessage = {
      type: 'players_turn',
      action,
    }
    this.gameService.sendMessage(message)
  }

  private async askForSuit(): Promise<Suit | void> {
    const modal = await this.modalController.create({
      component: SelectSuitComponent,
      cssClass: 'select-suit-modal',
    })
    await modal.present()
    const dismiss = await modal.onWillDismiss()
    if (dismiss.role === 'submit' && dismiss.data) {
      return dismiss.data
    }
  }
}
