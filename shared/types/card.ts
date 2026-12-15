export type Suit = 'Heart' | 'Green' | 'Dick' | 'Ball'
export type Value = '7' | '8' | '9' | '10' | 'Jack' | 'Queen' | 'King' | 'Ace'

export interface Card {
    suit: Suit
    value: Value
}
