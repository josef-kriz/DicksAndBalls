import { Card, Suit } from './card'

interface Action {
    readonly action: string
}

export interface CardPlayed extends Action {
    action: 'card_played'
    card: Card
    changeColorTo?: Suit
}

export interface Draw extends Action {
    action: 'draw'
}

export interface SkippingTurn extends Action {
    action: 'skipping_turn'
}

export type PlayerAction = CardPlayed | Draw | SkippingTurn
