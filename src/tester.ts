import { type Center } from './center/center.js';
import { CenterBuilder } from './center/centerBuilder.js';

class Tester {
  static Run (): void {
    const testStr: string = 'Wynik testu czy ';
    let result: string = this.test1().toString();
    console.log(`${testStr} do strefy zabezpieczonej nie może wejść więcej niż 2 osoby: ${result}`);
    result = this.test2().toString();
    console.log(`${testStr} do strefy zabezpieczonej może wejść Meneger pomimo limitu osób: ${result}`);
    result = this.test3(725, 'Operacyjna').toString();
    console.log(`${testStr} do strefy operaczyjnej nie może wejść Handlarz: ${result}`);
    result = this.test3(230, 'Zabezpieczona').toString();
    console.log(`${testStr} do strefy zabezpieczonej nie może wejść Operator: ${result}`);
    result = this.test4().toString();
    console.log(`${testStr} osoba jest usuwana z danej strefy kiedy przejdzie do innej: ${result}`);
    result = this.test5().toString();
    console.log(`${testStr} do strefy może wejść Dozorca bez innego pracownika: ${result}`);
  }

  private static test1 (): boolean {
    const center = CenterBuilder.createTestCenter();
    const result: boolean = this.fillSafeZone(center);
    if (!result) return false;
    return !center.moveCard(102, 'Zabezpieczona')[0];
  }

  private static test2 (): boolean {
    const center = CenterBuilder.createTestCenter();
    const result: boolean = this.fillSafeZone(center);
    if (!result) return false;
    return center.moveCard(22, 'Zabezpieczona')[0];
  }

  private static test3 (cardId: number, zoneName: string): boolean {
    const center = CenterBuilder.createTestCenter();
    return !center.moveCard(cardId, zoneName)[0];
  }

  private static test4 (): boolean {
    const center = CenterBuilder.createTestCenter();
    const startNumberOfCards: number = center.getAllCardsInZone('Transakcji').length;
    center.moveCard(725, 'Zewnętrzna');
    const endNumberOfCards: number = center.getAllCardsInZone('Transakcji').length;
    return (startNumberOfCards === endNumberOfCards + 1);
  }

  private static test5 (): boolean {
    const center: Center = CenterBuilder.createTestCenter();
    const result: boolean = center.moveCard(725, 'Zewnętrzna')[0];
    if (!result) return false;
    return !center.moveCard(1032, 'Transakcji')[0];
  }

  private static fillSafeZone (center: Center): boolean {
    let result: [result: boolean, message:string] = center.moveCard(123, 'Zabezpieczona');
    if (!result[0]) return false;
    result = center.moveCard(107, 'Zabezpieczona');
    return result[0];
  }
}

Tester.Run();
