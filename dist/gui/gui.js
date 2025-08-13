import { center } from '../main.js';
import { Card } from '../centerElements/card.js';
function initGUI(center) {
    const addButton = document.getElementById('addButton');
    const moveButton = document.getElementById('moveButton');
    const cardSelect = document.getElementById('cardSelect');
    addButton.addEventListener('click', addNewCard);
    moveButton.addEventListener('click', move);
    cardSelect.addEventListener('change', changeSelect);
    refreshGUI(center);
}
function refreshGUI(center) {
    const divList = document.getElementById('divList');
    renderList(center, divList);
    renderCardSelect(center);
}
function renderList(center, div) {
    clearElement(div);
    div.appendChild(getCardsLists(center));
}
function clearElement(element) {
    while (element.firstChild != null) {
        element.removeChild(element.lastChild);
    }
}
function getCardsList(center, zoneName) {
    const cardsList = document.createElement('ol');
    for (const card of center.getAllCardsInZone(zoneName)) {
        const cardElement = document.createElement('li');
        cardElement.innerText = card.getCardFullInfo();
        cardsList.appendChild(cardElement);
    }
    return cardsList;
}
function getCardsLists(center) {
    const listOfLists = document.createElement('ol');
    for (const name of center.getAllZonesName()) {
        const zoneTitle = document.createElement('li');
        zoneTitle.innerText = name;
        const zoneList = getCardsList(center, name);
        listOfLists.appendChild(zoneTitle);
        listOfLists.appendChild(zoneList);
    }
    return listOfLists;
}
function addEmptyOption(select) {
    const emptyOption = document.createElement('option');
    emptyOption.innerText = 'Wybierz...';
    emptyOption.setAttribute('value', '');
    select.appendChild(emptyOption);
}
function renderCardSelect(center) {
    const cardSelect = document.getElementById('cardSelect');
    clearElement(cardSelect);
    addEmptyOption(cardSelect);
    for (const card of center.getAllCards()) {
        const cardOption = document.createElement('option');
        cardOption.innerText = `${card.getNumber()} ${card.getOwnerFullName()}`;
        const cid = card.getNumber().toString();
        cardOption.setAttribute('value', cid);
        cardSelect.appendChild(cardOption);
    }
}
function renderTargetZoneOption(center) {
    var _a;
    const targetZoneSelect = document.getElementById('targetZoneSelect');
    clearElement(targetZoneSelect);
    addEmptyOption(targetZoneSelect);
    const currentZoneName = (_a = document.getElementById('currentZoneLabel')) === null || _a === void 0 ? void 0 : _a.textContent;
    for (const zoneName of center.getAccessibleZoneName(currentZoneName)) {
        const targetOption = document.createElement('option');
        targetOption.innerText = zoneName;
        targetOption.setAttribute('value', zoneName);
        targetZoneSelect.appendChild(targetOption);
    }
}
function changeSelect() {
    const currentZoneLabel = document.getElementById('currentZoneLabel');
    const cardSelect = document.getElementById('cardSelect');
    currentZoneLabel.innerText = center.getZoneNameWhereIsCard(parseInt(cardSelect.value));
    renderTargetZoneOption(center);
}
function move() {
    const cardSelect = document.getElementById('cardSelect');
    const targetZoneSelect = document.getElementById('targetZoneSelect');
    const cid = parseInt(cardSelect.value);
    const result = center.moveCard(cid, targetZoneSelect.value);
    ifResult(result);
}
function addNewCard() {
    const cidInput = document.getElementById('cid');
    const nameInput = document.getElementById('name');
    const surnameInput = document.getElementById('surname');
    const cid = parseInt(cidInput.value);
    const name = nameInput.value;
    const surname = surnameInput.value;
    const result = center.addCard(new Card(cid, name, surname), 'Zewnętrzna');
    ifResult(result);
}
function ifResult(result) {
    if (result[0]) {
        refreshGUI(center);
    }
    else {
        alert(result[1]);
    }
}
initGUI(center);
