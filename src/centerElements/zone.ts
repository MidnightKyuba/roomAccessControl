import { CardsTypes } from './cardsTypes.js';
import { type Card } from './card.js';
import { type Door } from './door.js';
export class Zone {
  private readonly name: string;
  private readonly maxCard: number;
  private readonly cards: Card[] = [];
  readonly allowWorkerTypes: CardsTypes[] = [];
  private readonly doors: Door[] = [];
  private readonly observators: Zone[] = [];

  constructor (name: string, maxCard: number, allowWorkerTypes: CardsTypes[]) {
    this.name = name;
    this.maxCard = maxCard;
    this.allowWorkerTypes = allowWorkerTypes;
  }

  canEnter = (card: Card): boolean => this.allowWorkerTypes.some(x => x === card.getType()) ||
        (this.cards.length > 0 && card.getType() === CardsTypes.Dozorca) || card.getType() === CardsTypes.Meneger;

  addCard (card: Card): [result:boolean, message:string] {
    if (this.canEnter(card)) {
      if (this.cards.length < this.maxCard || this.maxCard === 0 || card.getType() === CardsTypes.Meneger) {
        this.cards.push(card);
        return [true, 'Pracownik wszedł do strefy ' + this.name];
      } else {
        return [false, 'Pracownik nie może wejść ponieważ osiągnięto maksymalną ilość osób w strefie!'];
      }
    } else {
      return [false, 'Pracownik nie ma uprawnień aby wejść do strefy!'];
    }
  }

  removeCard (card: Card): [result: boolean, message:string] {
    const index: number = this.cards.findIndex(x => x === card);
    if (index >= 0) {
      this.cards.splice(index, 1);
      return [true, 'Pracownik wyszedł że strefy ' + this.name];
    }
    return [false, 'Pracownika nie ma w tej stefie!'];
  }

  ifExistCard = (cardId: number): boolean => (this.cards.findIndex(x => x.getNumber() === cardId) >= 0);

  getCard (cardId: number): Card | null {
    for (const card of this.cards) {
      if (card.getNumber() === cardId) {
        return card;
      }
    }
    throw new Error('Karta nie istnieje');
  }

  howManyCards = (): number => this.cards.length;

  getCards = (): Card[] => [...this.cards];

  getName = (): string => this.name;

  addDoor (door: Door): void { this.doors.push(door); }

  getDoors = (): Door[] => [...this.doors];

  public get observatorsArray (): Zone[] {
    return this.observators;
  }

  addObservator (zone: Zone): void { this.observators.push(zone); }
}
