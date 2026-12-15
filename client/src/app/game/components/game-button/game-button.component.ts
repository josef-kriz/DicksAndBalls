import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core'
import { GameService } from '../../game.service'
import { ChangeGameStateMessage, RemovePlayerMessage } from '../../../models/message'
import { IonButton } from '@ionic/angular/standalone'
import { TranslatePipe } from '@ngx-translate/core'

@Component({
  selector: 'app-game-button',
  templateUrl: './game-button.component.html',
  styleUrls: ['./game-button.component.scss'],
  imports: [
    IonButton,
    TranslatePipe
  ]
})
export class GameButtonComponent implements OnChanges {
  @Input() tableId?: string
  @Input() gameActive?: boolean
  @Input() isWinner?: boolean
  @Input() cardsCount?: number
  @Output() playerName: EventEmitter<undefined> = new EventEmitter()

  canEndGame = true

  constructor(
    private gameService: GameService,
  ) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.gameActive || changes.isWinner || changes.cardsCount) {
      this.canEndGame = !!this.gameActive && !this.isWinner && !!this.cardsCount && this.cardsCount > 0
    }
  }

  stopGame(): void {
    const message: ChangeGameStateMessage = {
      type: 'change_game',
      active: false,
    }
    this.gameService.sendMessage(message)
  }

  leaveGame(): void {
    const message: RemovePlayerMessage = {
      type: 'remove_player',
      tableId: this.tableId || 'main',
    }
    this.gameService.sendMessage(message)
    this.playerName.emit(undefined)
  }
}
