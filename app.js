document.addEventListener('DOMContentLoaded', function () {
const contactList = document.getElementById('contactList');
const addBtn = document.getElementById('addBtn');
const nameInput = document.getElementById('nameInput');
const phoneInput = document.getElementById('phoneInput');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

function renderContacts() {
contactList.innerHTML = '';
contacts.forEach(contact => {
const li = document.createElement('li');
li.innerHTML = `<div class='contact-info'>${contact.name} - ${contact.phone}</div>`;

const deleteBtn = document.createElement('button');
deleteBtn.className = 'delete-btn';
deleteBtn.innerText = 'Delete';
deleteBtn.onclick = function () {
deleteContact(contact.id);
};

li.appendChild(deleteBtn);
contactList.appendChild(li);
});
}

function addContact() {
const name = nameInput.value;
const phone = phoneInput.value;

if (!name || !phone) {
alert('Please fill in both fields');
return;
}

const newContact = { id: Date.now(), name, phone };
contacts.push(newContact);
localStorage.setItem('contacts', JSON.stringify(contacts));
renderContacts();
nameInput.value = '';
phoneInput.value = '';
}

function deleteContact(id) {
contacts = contacts.filter(contact => contact.id !== id);
localStorage.setItem('contacts', JSON.stringify(contacts));
renderContacts();
}

addBtn.onclick = addContact;
renderContacts();
});

