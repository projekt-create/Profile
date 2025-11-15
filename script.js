const edit = document.querySelector('#editprofie');
const profile = document.querySelector('#profile');
const form = document.querySelector('.form');
const name = document.querySelector('#name');
const email = document.querySelector('#email');
const age = document.querySelector('#age');
const phone = document.querySelector('#phone');
const hobby = document.querySelector('#hobby');
const saveBtn = document.querySelector('#saveBtn');
const data = document.querySelector('.footer__text');
const inputprofile = document.querySelector('#inputprofile');
const infoname = document.querySelector('#infoName');
const infoemail = document.querySelector('#infoEmail');
const infoage = document.querySelector('#infoAge');
const infophone = document.querySelector('#infoPhone');
const infohobby = document.querySelector('#infoHobby');
const box = document.querySelector('.box');
let img = document.createElement('img');

img.setAttribute('src', '');
img.setAttribute('alt', 'profile image');
img.setAttribute('class', 'profile');

edit.addEventListener('click', (e) => {
    e.preventDefault();
    inputprofile.style.display = 'flex';
});


inputprofile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        if (!inputprofile.value) {
            alert('Please enter a valid image URL');
            return;
        }else {
            img.setAttribute('src', inputprofile.value);
            box.appendChild(img);
            profile.style.display = 'none';
            inputprofile.style.display = 'none';
            inputprofile.value = '';
        }
    }
});

saveBtn.addEventListener('click', (e) => {
    e.preventDefault();
    infoname.innerHTML = `Name: ${name.value}`;
    infoemail.innerHTML = `Email: ${email.value}`;
    infoage.innerHTML = `Age: ${age.value}`;
    infophone.innerHTML = `Phone: ${phone.value}`;
    infohobby.innerHTML = `Hobby: ${hobby.value}`;
    data.innerHTML = new Date().toLocaleString();
    name.value = '';
    email.value = '';
    age.value = '';
    phone.value = '';
    hobby.value = '';
});
