import { type Card } from './card.js';
import { type Zone } from './zone.js';
export class Door {
  private readonly targetZone: Zone;

  constructor (targetZone: Zone) {
    this.targetZone = targetZone;
  }

  goThrought (card: Card): [result: boolean, message:string] {
    const result = this.targetZone.addCard(card);
    if (result[0]) {
      for (const zone of this.targetZone.observatorsArray) {
        zone.removeCard(card);
      }
    }
    return result;
  }

  getTargetZone = (): Zone => this.targetZone;
}
