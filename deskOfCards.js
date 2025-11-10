export function printDeckOfCards(cards){
    function createCard(face, suit){
    const validFaces = ['2','3','4','5','6','7','8','9','10','J','Q', 'K','A'];
    const validSuit = {
        'S': '\u2660',
        'H': '\u2665',
        'D': '\u2666',
        'C': '\u2663'
    };

    if(!validFaces.includes(face)){
        throw new Error(`Invalid card: ${face}${suit}`);
    }
    
    if(!validSuit.hasOwnProperty(suit)){
        throw new Error(`Invalid card: ${face}${suit}`);
    }

    return {
        face,
        suit,
       toString() {
          return `${this.face}${validSuit[this.suit]}`
       }
    };

 }
 return cards.map(card => createCard(card.face, card.suit))
}