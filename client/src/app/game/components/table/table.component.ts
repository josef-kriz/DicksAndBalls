import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core'
import { Card, Suit } from '../../../models/card'
import { Draw, PlayerAction, SkippingTurn } from '../../../models/player-action'
import { ChangeGameStateMessage, PlayersTurnMessage } from '../../../models/message'
import { GameService } from '../../game.service'
import { SettingsService } from '../../../settings/settings.service'
import { IonCol, IonGrid, IonIcon, IonRow } from '@ionic/angular/standalone'
import { AsyncPipe, NgForOf, NgIf, SlicePipe } from '@angular/common'
import { TranslatePipe } from '@ngx-translate/core'
import { DeckCardComponent } from './deck-card/deck-card.component'
import { CardsComponent } from './cards/cards.component'

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  imports: [
    IonGrid,
    IonRow,
    IonCol,
    AsyncPipe,
    TranslatePipe,
    IonIcon,
    DeckCardComponent,
    NgIf,
    CardsComponent,
    NgForOf,
    SlicePipe
  ]
})
export class TableComponent implements OnChanges {
  @Input() gameActive?: boolean
  @Input() playerName?: string
  @Input() participating?: boolean
  @Input() deckTop?: Card[]
  @Input() playerOnTurn?: string
  @Input() cards?: Card[]
  @Input() colorChangedTo?: Suit
  @Input() isSkippingTurn?: boolean
  @Input() isWinner?: boolean
  @Input() isLoser?: boolean
  @Input() shouldDraw?: number
  @Input() cardsInDeck?: string
  @Input() playersCount?: number
  @Output() nameChange: EventEmitter<string> = new EventEmitter()

  reversedDeck?: Card[]
  cardBack = this.settingsService.getCardBack()
  canShuffle = false

  constructor(
    private gameService: GameService,
    private settingsService: SettingsService,
  ) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.deckTop?.currentValue) this.reversedDeck = [...changes.deckTop.currentValue].reverse()

    if (changes.gameActive || changes.participating || changes.playersCount) {
      this.canShuffle = !this.gameActive && !!this.participating && !!this.playersCount && this.playersCount >= 2
    }
  }

  handleDeckClick(): void {
    if (!this.participating) {
      return
    }

    if (!this.gameActive && this.participating && this.playersCount && this.playersCount >= 2) {
      const message: ChangeGameStateMessage = {
        type: 'change_game',
        active: true,
      }
      this.gameService.sendMessage(message)
      return
    }

    if (this.isSkippingTurn) {
      this.skipATurn()
    } else {
      this.drawCard()
    }
  }

  /**
   * Helps Angular decide whether to update a card in the deck by giving each card a unique key
   * @param index not used
   * @param card combines the value and suit to create a unique key
   */
  trackByCard(index: number, card: Card): string {
    return `${card.value}${card.suit}`
  }

  private drawCard(): void {
    const action: Draw = {
      action: 'draw',
    }
    this.sendPlayerAction(action)
  }

  private skipATurn(): void {
    const action: SkippingTurn = {
      action: 'skipping_turn',
    }
    this.sendPlayerAction(action)
  }

  private sendPlayerAction(action: PlayerAction): void {
    const message: PlayersTurnMessage = {
      type: 'players_turn',
      action,
    }
    this.gameService.sendMessage(message)
  }
}
