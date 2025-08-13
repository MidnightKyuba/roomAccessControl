import { CardsTypes } from './cardsTypes.js';
export class Card {
  private readonly number: number;
  private readonly name: string;
  private readonly surname: string;

  constructor (number: number, name: string, surname: string) {
    this.number = number;
    this.name = name;
    this.surname = surname;
  }

  getNumber = (): number => this.number;

  getOwnerFullName = (): string => this.name + ' ' + this.surname;

  getCardFullInfo = (): string => `Numer karty: ${this.number}\nPełne imie: ${this.getOwnerFullName()}\nStanowisko: ${this.getType()}`;

  getType (): CardsTypes {
    if (this.number < 100) {
      return CardsTypes.Meneger;
    } else if (this.number < 201) {
      return CardsTypes.Safe;
    } else if (this.number < 501) {
      return CardsTypes.Operator;
    } else if (this.number < 1000) {
      return CardsTypes.Handlarz;
    } else {
      return CardsTypes.Dozorca;
    }
  }
}
