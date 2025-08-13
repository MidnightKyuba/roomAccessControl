export class Center {
    constructor() {
        this.zones = [];
    }
    addZone(newZone) {
        let ifallow = true;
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
    addCard(newCard, zoneTargetName) {
        const result = [false, ''];
        let ifallow = true;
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
    moveCard(cardId, zoneTargetName) {
        const result = [false, 'Nie ma karty od danym id'];
        for (const zone of this.zones) {
            if (zone.ifExistCard(cardId)) {
                const card = zone.getCard(cardId);
                result[1] = 'W danej strefie nie ma drzwi prowadzących do podanego pomieszczenia';
                for (const door of zone.getDoors()) {
                    if (door.getTargetZone().getName() === zoneTargetName) {
                        return door.goThrought(card);
                    }
                }
                break;
            }
        }
        return result;
    }
    getAllCardsInZone(zoneName) {
        for (const zone of this.zones) {
            if (zone.getName() === zoneName) {
                return [...zone.getCards()];
            }
        }
        throw new Error('Nie ma strefy o podanej nazwie');
    }
    getAllCards() {
        let cards = [];
        for (const zone of this.zones) {
            cards = [...cards, ...this.getAllCardsInZone(zone.getName())];
        }
        return cards;
    }
    getAllZonesName() {
        const names = [];
        for (const zone of this.zones) {
            names.push(zone.getName());
        }
        return names;
    }
    getZoneNameWhereIsCard(cardId) {
        for (const zone of this.zones) {
            if (zone.ifExistCard(cardId)) {
                return zone.getName();
            }
        }
        throw new Error('Nie znaleziono karty w żadnej że stref');
    }
    getAccessibleZoneName(currentZoneName) {
        const names = [];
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
