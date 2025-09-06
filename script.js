// 2 & 3: print to console and change <h1>
const h1 = document.getElementById('title');
document.getElementById('my-button').addEventListener('click', () => {
  console.log('hello world');
  h1.textContent = 'Moi maailma';
});

// 4 & 5: add <li> with textarea text
const list = document.getElementById('my-list');
const textarea = document.getElementById('custom-text');
document.getElementById('add-data').addEventListener('click', () => {
  const text = textarea.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  textarea.value = '';
  textarea.focus();
});
