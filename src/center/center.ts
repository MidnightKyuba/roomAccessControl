import { type Zone } from '../centerElements/zone.js';
import { type Card } from '../centerElements/card.js';
export class Center {
  private readonly zones: Zone[] = [];

  addZone (newZone: Zone): void {
    let ifallow: boolean = true;
    for (const zone of this.zones) {
      if (zone.getName() === newZone.getName()) {
        ifallow = false;
        break;
      }
    }
    if (ifallow) {
      this.zones.push(newZone);
    }
  }

  addCard (newCard: Card, zoneTargetName: string): [result:boolean, message:string] {
    const result: [result:boolean, message:string] = [false, ''];
    let ifallow: boolean = true;
    for (const card of this.getAllCards()) {
      if (card.getNumber() === newCard.getNumber()) {
        ifallow = false;
        break;
      }
    }
    if (ifallow) {
      for (const zone of this.zones) {
        if (zone.getName() === zoneTargetName) {
          return zone.addCard(newCard);
        }
      }
    }
    return result;
  }

  moveCard (cardId: number, zoneTargetName: string): [result: boolean, message:string] {
    const result: [result: boolean, message:string] = [false, 'Nie ma karty od danym id'];
    for (const zone of this.zones) {
      if (zone.ifExistCard(cardId)) {
        const card: Card | null = zone.getCard(cardId);
        result[1] = 'W danej strefie nie ma drzwi prowadzących do podanego pomieszczenia';
        for (const door of zone.getDoors()) {
          if (door.getTargetZone().getName() === zoneTargetName) {
            return door.goThrought(card as Card);
          }
        }
        break;
      }
    }
    return result;
  }

  getAllCardsInZone (zoneName: string): Card[] {
    for (const zone of this.zones) {
      if (zone.getName() === zoneName) {
        return [...zone.getCards()];
      }
    }
    throw new Error('Nie ma strefy o podanej nazwie');
  }

  getAllCards (): Card[] {
    let cards: Card[] = [];
    for (const zone of this.zones) {
      cards = [...cards, ...this.getAllCardsInZone(zone.getName())];
    }
    return cards;
  }

  getAllZonesName (): string[] {
    const names: string[] = [];
    for (const zone of this.zones) {
      names.push(zone.getName());
    }
    return names;
  }

  getZoneNameWhereIsCard (cardId: number): string {
    for (const zone of this.zones) {
      if (zone.ifExistCard(cardId)) {
        return zone.getName();
      }
    }
    throw new Error('Nie znaleziono karty w żadnej że stref');
  }

  getAccessibleZoneName (currentZoneName: string): string[] {
    const names: string[] = [];
    for (const zone of this.zones) {
      if (zone.getName() === currentZoneName) {
        for (const door of zone.getDoors()) {
          names.push(door.getTargetZone().getName());
        }
        break;
      }
    }
    return names;
  }
}
