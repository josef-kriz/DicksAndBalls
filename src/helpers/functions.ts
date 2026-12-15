import type { CardPlayed, Draw, PlayerAction, SkippingTurn } from '@shared/types/playerAction'
import type {
  AddPlayerMessage,
  ChangeGameStateMessage,
  ClientMessage,
  JoinTableMessage, Message, PlayersTurnMessage,
  RemovePlayerMessage
} from '@shared/types/message'
import type { Card } from '@shared/types/card'

export function isCardPlayedAction(action: PlayerAction): action is CardPlayed {
  return action.action === 'card_played'
}

export function isDrawAction(action: PlayerAction): action is Draw {
  return action.action === 'draw'
}

export function isSkippingTurnAction(action: PlayerAction): action is SkippingTurn {
  return action.action === 'skipping_turn'
}

export function isJoinTableMessage(message: Message): message is JoinTableMessage {
  return message.type === 'join_table'
}

export function isAddPlayerMessage(message: Message): message is AddPlayerMessage {
  return message.type === 'add_player'
}

export function isRemovePlayerMessage(message: ClientMessage): message is RemovePlayerMessage {
  return message.type === 'remove_player'
}

export function isChangeGameMessage(message: Message): message is ChangeGameStateMessage {
  return message.type === 'change_game'
}

export function isPlayersTurnMessage(message: Message): message is PlayersTurnMessage {
  return message.type === 'players_turn'
}

export function sameCards(cardA: Card, cardB: Card): boolean {
  return cardA.suit === cardB.suit && cardA.value === cardB.value
}

export const getUnshuffledDeck = (): Card[] => [
  {
    suit: 'Heart',
    value: '7',
  },
  {
    suit: 'Heart',
    value: '8',
  },
  {
    suit: 'Heart',
    value: '9',
  },
  {
    suit: 'Heart',
    value: '10',
  },
  {
    suit: 'Heart',
    value: 'Jack',
  },
  {
    suit: 'Heart',
    value: 'Queen',
  },
  {
    suit: 'Heart',
    value: 'King',
  },
  {
    suit: 'Heart',
    value: 'Ace',
  },
  {
    suit: 'Green',
    value: '7',
  },
  {
    suit: 'Green',
    value: '8',
  },
  {
    suit: 'Green',
    value: '9',
  },
  {
    suit: 'Green',
    value: '10',
  },
  {
    suit: 'Green',
    value: 'Jack',
  },
  {
    suit: 'Green',
    value: 'Queen',
  },
  {
    suit: 'Green',
    value: 'King',
  },
  {
    suit: 'Green',
    value: 'Ace',
  },
  {
    suit: 'Dick',
    value: '7',
  },
  {
    suit: 'Dick',
    value: '8',
  },
  {
    suit: 'Dick',
    value: '9',
  },
  {
    suit: 'Dick',
    value: '10',
  },
  {
    suit: 'Dick',
    value: 'Jack',
  },
  {
    suit: 'Dick',
    value: 'Queen',
  },
  {
    suit: 'Dick',
    value: 'King',
  },
  {
    suit: 'Dick',
    value: 'Ace',
  },
  {
    suit: 'Ball',
    value: '7',
  },
  {
    suit: 'Ball',
    value: '8',
  },
  {
    suit: 'Ball',
    value: '9',
  },
  {
    suit: 'Ball',
    value: '10',
  },
  {
    suit: 'Ball',
    value: 'Jack',
  },
  {
    suit: 'Ball',
    value: 'Queen',
  },
  {
    suit: 'Ball',
    value: 'King',
  },
  {
    suit: 'Ball',
    value: 'Ace',
  },
]
