import { CardsTypes } from './cardsTypes.js';
export class Card {
    constructor(number, name, surname) {
        this.getNumber = () => this.number;
        this.getOwnerFullName = () => this.name + ' ' + this.surname;
        this.getCardFullInfo = () => `Numer karty: ${this.number}\nPełne imie: ${this.getOwnerFullName()}\nStanowisko: ${this.getType()}`;
        this.number = number;
        this.name = name;
        this.surname = surname;
    }
    getType() {
        if (this.number < 100) {
            return CardsTypes.Meneger;
        }
        else if (this.number < 201) {
            return CardsTypes.Safe;
        }
        else if (this.number < 501) {
            return CardsTypes.Operator;
        }
        else if (this.number < 1000) {
            return CardsTypes.Handlarz;
        }
        else {
            return CardsTypes.Dozorca;
        }
    }
}
