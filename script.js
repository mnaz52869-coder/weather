console.log('script is')

document.querySelector('#bottle');
const bottle=document.querySelector('#bottle');

const winter=document.getElementById('winter');
winter.textContent='WELCOME TO MY GLACIER VIEW COLDRING WEBSITE';

const rotatebtn =document.getElementById('rotate-btn');
rotatebtn.addEventListener('click',()=>{ alert('Glacier view activated');})

const need=document.getElementById('need');
need.addEventListener('click',()=>{winter.textContent='Explore Our Three Channels: Glacier, Nature, and Refreshment';});

document.addEventListener('DOMContentLoaded', () => {
    const index = document.getElementById('index');
    index.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = document.getElementById('searchbar').value;
      window.open('https://www.google.com/search?q=' + encodeURIComponent(query), '_blank');
       
    });
});

fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));