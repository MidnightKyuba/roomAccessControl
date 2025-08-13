import { CardsTypes } from './cardsTypes.js';
export class Zone {
    constructor(name, maxCard, allowWorkerTypes) {
        this.cards = [];
        this.allowWorkerTypes = [];
        this.doors = [];
        this.observators = [];
        this.canEnter = (card) => this.allowWorkerTypes.some(x => x === card.getType()) ||
            (this.cards.length > 0 && card.getType() === CardsTypes.Dozorca) || card.getType() === CardsTypes.Meneger;
        this.ifExistCard = (cardId) => (this.cards.findIndex(x => x.getNumber() === cardId) >= 0);
        this.howManyCards = () => this.cards.length;
        this.getCards = () => [...this.cards];
        this.getName = () => this.name;
        this.getDoors = () => [...this.doors];
        this.name = name;
        this.maxCard = maxCard;
        this.allowWorkerTypes = allowWorkerTypes;
    }
    addCard(card) {
        if (this.canEnter(card)) {
            if (this.cards.length < this.maxCard || this.maxCard === 0 || card.getType() === CardsTypes.Meneger) {
                this.cards.push(card);
                return [true, 'Pracownik wszedł do strefy ' + this.name];
            }
            else {
                return [false, 'Pracownik nie może wejść ponieważ osiągnięto maksymalną ilość osób w strefie!'];
            }
        }
        else {
            return [false, 'Pracownik nie ma uprawnień aby wejść do strefy!'];
        }
    }
    removeCard(card) {
        const index = this.cards.findIndex(x => x === card);
        if (index >= 0) {
            this.cards.splice(index, 1);
            return [true, 'Pracownik wyszedł że strefy ' + this.name];
        }
        return [false, 'Pracownika nie ma w tej stefie!'];
    }
    getCard(cardId) {
        for (const card of this.cards) {
            if (card.getNumber() === cardId) {
                return card;
            }
        }
        throw new Error('Karta nie istnieje');
    }
    addDoor(door) { this.doors.push(door); }
    get observatorsArray() {
        return this.observators;
    }
    addObservator(zone) { this.observators.push(zone); }
}
