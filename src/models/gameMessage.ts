/**
 * This interface represents the game's response after a player makes his turn.
 * It contains all the necessary messages that need to be sent
 */
import type { GameStateMessage, GameUpdateMessage, PlayerUpdateMessage } from '@shared/types/message'

export interface GameMessage {
    gameState: GameStateMessage
    gameUpdate: GameUpdateMessage
    players: {
        player: string
        playerUpdate: PlayerUpdateMessage
    }[]
}
