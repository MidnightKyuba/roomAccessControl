export class Door {
    constructor(targetZone) {
        this.getTargetZone = () => this.targetZone;
        this.targetZone = targetZone;
    }
    goThrought(card) {
        const result = this.targetZone.addCard(card);
        if (result[0]) {
            for (const zone of this.targetZone.observatorsArray) {
                zone.removeCard(card);
            }
        }
        return result;
    }
}
