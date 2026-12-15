import { Card, Suit } from './card'
import { Opponent } from './player'
import { PlayerAction } from './playerAction'

export interface Message {
    readonly type: string
}

export interface ErrorMessage extends Message {
    type: 'error'
    message: string
}

// ------------------------- Client -> Server -------------------------

export interface JoinTableMessage extends Message {
    type: 'join_table'
    id: string
}

export interface AddPlayerMessage extends Message {
    type: 'add_player'
    player: string
}

export interface RemovePlayerMessage extends Message {
    type: 'remove_player'
    tableId: string
}

export interface ChangeGameStateMessage extends Message {
    type: 'change_game'
    active: boolean
}

export interface PlayersTurnMessage extends Message {
    type: 'players_turn'
    action: PlayerAction
}

export type ClientMessage =
  ErrorMessage |
  JoinTableMessage |
  AddPlayerMessage |
  RemovePlayerMessage |
  ChangeGameStateMessage |
  PlayersTurnMessage

// ------------------------- Server -> Client -------------------------

export interface GameStateMessage extends Message {
    type: 'game_state'
    active: boolean
    players: Opponent[]
}

export interface TextMessage {
    translationId: string
    values?: {[key: string]: string | TextMessage}
}

export interface GameUpdateMessage extends Message {
    type: 'game_update'
    deckTop: Card[]
    message: TextMessage[]
    cardsInDeck: string
    playerOnTurn?: string
    colorChangedTo?: Suit
    skippingNextPlayer: boolean
    broughtBackToGame?: string
    drewCards: number
    shouldDraw: number
}

export interface PlayerUpdateMessage extends Message {
    type: 'player_update'
    cards: Card[]
    place: number
    loser: boolean
}

// ------------------------- Tables -------------------------

export interface TableInfo {
    id: string
    name: string
    playersCount: number
}

export interface TableUpdateMessage extends Message {
    type: 'table_update'
    tables: TableInfo[]
}

export interface AddTableMessage extends Message {
    type: 'add_table'
    name: string
}

// ------------------------- Chat -------------------------

export interface ChatMessage extends Message {
    type: 'chat_message'
    author: string
    text: string
}
