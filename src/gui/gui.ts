import { type Center } from '../center/center.js';
import { center } from '../main.js';
import { Card } from '../centerElements/card.js';

function initGUI (center: Center): void {
  const addButton: HTMLButtonElement = document.getElementById('addButton') as HTMLButtonElement;
  const moveButton: HTMLButtonElement = document.getElementById('moveButton') as HTMLButtonElement;
  const cardSelect: HTMLSelectElement = document.getElementById('cardSelect') as HTMLSelectElement;
  addButton.addEventListener('click', addNewCard);
  moveButton.addEventListener('click', move);
  cardSelect.addEventListener('change', changeSelect);
  refreshGUI(center);
}

function refreshGUI (center: Center): void {
  const divList: HTMLDivElement = document.getElementById('divList') as HTMLDivElement;
  renderList(center, divList);
  renderCardSelect(center);
}

function renderList (center: Center, div: HTMLDivElement): void {
  clearElement(div);
  div.appendChild(getCardsLists(center));
}

function clearElement (element: HTMLElement): void {
  while (element.firstChild != null) {
    element.removeChild(element.lastChild as ChildNode);
  }
}

function getCardsList (center: Center, zoneName: string): HTMLElement {
  const cardsList: HTMLElement = document.createElement('ol');
  for (const card of center.getAllCardsInZone(zoneName)) {
    const cardElement: HTMLElement = document.createElement('li');
    cardElement.innerText = card.getCardFullInfo();
    cardsList.appendChild(cardElement);
  }
  return cardsList;
}

function getCardsLists (center: Center): HTMLElement {
  const listOfLists: HTMLElement = document.createElement('ol');
  for (const name of center.getAllZonesName()) {
    const zoneTitle: HTMLElement = document.createElement('li');
    zoneTitle.innerText = name;
    const zoneList: HTMLElement = getCardsList(center, name);
    listOfLists.appendChild(zoneTitle);
    listOfLists.appendChild(zoneList);
  }
  return listOfLists;
}

function addEmptyOption (select: HTMLElement): void {
  const emptyOption: HTMLElement = document.createElement('option');
  emptyOption.innerText = 'Wybierz...';
  emptyOption.setAttribute('value', '');
  select.appendChild(emptyOption);
}

function renderCardSelect (center: Center): void {
  const cardSelect: HTMLElement = document.getElementById('cardSelect') as HTMLElement;
  clearElement(cardSelect);
  addEmptyOption(cardSelect);
  for (const card of center.getAllCards()) {
    const cardOption: HTMLElement = document.createElement('option');
    cardOption.innerText = `${card.getNumber()} ${card.getOwnerFullName()}`;
    const cid: string = card.getNumber().toString();
    cardOption.setAttribute('value', cid);
    cardSelect.appendChild(cardOption);
  }
}

function renderTargetZoneOption (center: Center): void {
  const targetZoneSelect: HTMLElement = document.getElementById('targetZoneSelect') as HTMLElement;
  clearElement(targetZoneSelect);
  addEmptyOption(targetZoneSelect);
  const currentZoneName: string = document.getElementById('currentZoneLabel')?.textContent as string;
  for (const zoneName of center.getAccessibleZoneName(currentZoneName)) {
    const targetOption: HTMLElement = document.createElement('option');
    targetOption.innerText = zoneName;
    targetOption.setAttribute('value', zoneName);
    targetZoneSelect.appendChild(targetOption);
  }
}

function changeSelect (): void {
  const currentZoneLabel: HTMLElement = document.getElementById('currentZoneLabel') as HTMLElement;
  const cardSelect: HTMLSelectElement = document.getElementById('cardSelect') as HTMLSelectElement;
  currentZoneLabel.innerText = center.getZoneNameWhereIsCard(parseInt(cardSelect.value));
  renderTargetZoneOption(center);
}

function move (): void {
  const cardSelect: HTMLSelectElement = document.getElementById('cardSelect') as HTMLSelectElement;
  const targetZoneSelect: HTMLSelectElement = document.getElementById('targetZoneSelect') as HTMLSelectElement;
  const cid: number = parseInt(cardSelect.value);
  const result: [result:boolean, message:string] = center.moveCard(cid, targetZoneSelect.value);
  ifResult(result);
}

function addNewCard (): void {
  const cidInput: HTMLInputElement = document.getElementById('cid') as HTMLInputElement;
  const nameInput: HTMLInputElement = document.getElementById('name') as HTMLInputElement;
  const surnameInput: HTMLInputElement = document.getElementById('surname') as HTMLInputElement;
  const cid: number = parseInt(cidInput.value);
  const name: string = nameInput.value;
  const surname: string = surnameInput.value;
  const result: [result:boolean, message:string] = center.addCard(new Card(cid, name, surname), 'Zewnętrzna');
  ifResult(result);
}

function ifResult (result: [result:boolean, message:string]): void {
  if (result[0]) {
    refreshGUI(center);
  } else {
    alert(result[1]);
  }
}

initGUI(center);
