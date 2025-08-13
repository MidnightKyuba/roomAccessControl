import { CenterBuilder } from './center/centerBuilder.js';

export const center = CenterBuilder.createSecureCash(true);

try {
  console.log(center.getAllCardsInZone('Zewnętrzna'));
} catch (e: any) {
  console.log(e);
}
