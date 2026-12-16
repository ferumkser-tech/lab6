'use strict';

const form = document.querySelector('#comment-form');
const nameInput = document.querySelector('#name');
const commentInput = document.querySelector('#comment');
const message = document.querySelector('#form-message');
const commentsList = document.querySelector('#comments-list');
const countElement = document.querySelector('#comment-count');

let nextId = 1;
let comments = [];

function showError(text) {
  message.textContent = text;
}

function updateCount() {
  countElement.textContent = String(comments.length);
}

function renderComments() {
  const fragment = document.createDocumentFragment();

  if (comments.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'empty-state';
    emptyItem.textContent = 'Пока комментариев нет. Будьте первым!';
    fragment.append(emptyItem);
  } else {
    comments.forEach((comment, index) => {
      const item = document.createElement('li');
      item.className = 'comment-card';

      const topLine = document.createElement('div');
      topLine.className = 'comment-topline';

      const author = document.createElement('p');
      author.className = 'comment-author';

      const number = document.createElement('span');
      number.className = 'comment-number';
      number.textContent = `#${index + 1}`;

      const authorName = document.createTextNode(comment.name);
      author.append(number, authorName);

      const deleteButton = document.createElement('button');
      deleteButton.className = 'delete-button';
      deleteButton.type = 'button';
      deleteButton.textContent = 'Удалить';
      deleteButton.setAttribute('aria-label', `Удалить комментарий ${index + 1}`);
      deleteButton.addEventListener('click', () => deleteComment(comment.id));

      const text = document.createElement('p');
      text.className = 'comment-text';
      text.textContent = comment.text;

      topLine.append(author, deleteButton);
      item.append(topLine, text);
      fragment.append(item);
    });
  }

  commentsList.replaceChildren(fragment);
  updateCount();
}

function deleteComment(id) {
  comments = comments.filter((comment) => comment.id !== id);
  renderComments();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const comment = commentInput.value.trim();

  if (name.length < 2 || name.length > 30) {
    showError('Имя должно содержать от 2 до 30 символов.');
    nameInput.focus();
    return;
  }

  if (comment.length < 1 || comment.length > 200) {
    showError('Комментарий должен содержать от 1 до 200 символов после удаления пробелов по краям.');
    commentInput.focus();
    return;
  }

  comments.push({ id: nextId, name, text: comment });
  nextId += 1;

  form.reset();
  showError('');
  renderComments();
  nameInput.focus();
});

renderComments();
