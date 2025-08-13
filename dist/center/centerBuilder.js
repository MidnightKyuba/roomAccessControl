import { Center } from './center.js';
import { Zone } from '../centerElements/zone.js';
import { CardsTypes } from '../centerElements/cardsTypes.js';
import { Door } from '../centerElements/door.js';
import { Card } from '../centerElements/card.js';
export class CenterBuilder {
    static createSecureCash(exampleCards = false) {
        const center = new Center();
        const typesForOutside = [CardsTypes.Dozorca, CardsTypes.Handlarz,
            CardsTypes.Meneger, CardsTypes.Operator, CardsTypes.Safe];
        const typesForTransaction = [CardsTypes.Handlarz, CardsTypes.Meneger,
            CardsTypes.Operator, CardsTypes.Safe];
        const typesForOperation = [CardsTypes.Operator, CardsTypes.Safe];
        const zoneOutside = new Zone('Zewnętrzna', 0, typesForOutside);
        const zoneTransaction = new Zone('Transakcji', 7, typesForTransaction);
        const zoneOperation = new Zone('Operacyjna', 5, typesForOperation);
        const zoneSafe = new Zone('Zabezpieczona', 2, [CardsTypes.Safe]);
        zoneOutside.addDoor(new Door(zoneTransaction));
        zoneTransaction.addObservator(zoneOutside);
        zoneTransaction.addDoor(new Door(zoneOutside));
        zoneOutside.addObservator(zoneTransaction);
        zoneOperation.addDoor(new Door(zoneTransaction));
        zoneTransaction.addObservator(zoneOperation);
        zoneTransaction.addDoor(new Door(zoneOperation));
        zoneOperation.addObservator(zoneTransaction);
        zoneSafe.addDoor(new Door(zoneOperation));
        zoneOperation.addObservator(zoneTransaction);
        zoneOperation.addDoor(new Door(zoneSafe));
        zoneSafe.addObservator(zoneOperation);
        center.addZone(zoneOutside);
        center.addZone(zoneTransaction);
        center.addZone(zoneOperation);
        center.addZone(zoneSafe);
        if (exampleCards) {
            const cards = this.createExampleCardsForSecureCash();
            for (const card of cards) {
                center.addCard(card, zoneOutside.getName());
            }
        }
        return center;
    }
    static createExampleCardsForSecureCash() {
        const cards = [];
        cards.push(new Card(22, 'Daniel', 'Wieczorek'));
        cards.push(new Card(123, 'Eryk', 'Wysocki'));
        cards.push(new Card(107, 'Maja', 'Wojciechowska'));
        cards.push(new Card(230, 'Julian', 'Rutkowski'));
        cards.push(new Card(412, 'Patryk', 'Adamski'));
        cards.push(new Card(351, 'Oliwia', 'Kamińska'));
        cards.push(new Card(665, 'Oliwia', 'Zawadzka'));
        cards.push(new Card(725, 'Szymon', 'Zając'));
        cards.push(new Card(1128, 'Bartek', 'Olszewski'));
        cards.push(new Card(1032, 'Eryk', 'Świątek'));
        return cards;
    }
    static createTestCenter() {
        const center = this.createSecureCash();
        const cards = this.createExampleCardsForSecureCash();
        center.addCard(cards[0], 'Operacyjna');
        center.addCard(cards[1], 'Operacyjna');
        center.addCard(cards[2], 'Operacyjna');
        center.addCard(new Card(102, 'Zenek', 'Nowak'), 'Operacyjna');
        center.addCard(cards[3], 'Operacyjna');
        center.addCard(cards[7], 'Transakcji');
        center.addCard(cards[9], 'Zewnętrzna');
        return center;
    }
}
