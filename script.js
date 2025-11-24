/* --------------------
   Contact Form Validation
   -------------------- */
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(email) {
  // simple email regex (usable for demo)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener('submit', function(e){
  e.preventDefault();
  let valid = true;
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formSuccess.textContent = '';

  if (!nameInput.value.trim()) {
    nameError.textContent = 'Please enter your name.';
    valid = false;
  }
  if (!emailInput.value.trim()) {
    emailError.textContent = 'Please enter your email.';
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    emailError.textContent = 'Please enter a valid email address.';
    valid = false;
  }
  if (!messageInput.value.trim()) {
    messageError.textContent = 'Please enter a message.';
    valid = false;
  }

  if (!valid) return;

  // Simulate form sending
  formSuccess.textContent = 'Message sent successfully (demo). Thank you!';
  contactForm.reset();
});

/* --------------------
   To-Do List (DOM Manipulation)
   -------------------- */
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');

function createTodoItem(text) {
  const li = document.createElement('li');
  li.className = 'todo-item';

  const left = document.createElement('div');
  left.className = 'todo-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'todo-checkbox';
  checkbox.setAttribute('aria-label', 'Mark task complete');

  const span = document.createElement('span');
  span.className = 'todo-text';
  span.textContent = text;

  left.appendChild(checkbox);
  left.appendChild(span);

  const actions = document.createElement('div');
  const delBtn = document.createElement('button');
  delBtn.className = 'remove-btn';
  delBtn.textContent = 'Delete';

  actions.appendChild(delBtn);
  li.appendChild(left);
  li.appendChild(actions);

  // events
  checkbox.addEventListener('change', () => {
    span.classList.toggle('completed', checkbox.checked);
  });
  delBtn.addEventListener('click', () => {
    li.remove();
  });

  return li;
}

addTodoBtn.addEventListener('click', () => {
  const val = todoInput.value.trim();
  if (!val) return;
  const item = createTodoItem(val);
  todoList.prepend(item);
  todoInput.value = '';
});

/* allow Enter key for adding */
todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTodoBtn.click();
  }
});

/* --------------------
   Gallery (Add / Remove / View)
   -------------------- */
const imgUrl = document.getElementById('imgUrl');
const addImgBtn = document.getElementById('addImgBtn');
const galleryGrid = document.getElementById('galleryGrid');

function createGalleryItem(url) {
  const wrapper = document.createElement('div');
  wrapper.className = 'gallery-item';

  // decide type by extension
  const lower = url.split('?')[0].toLowerCase();
  const isVideo = /\.(mp4|webm|ogg)$/.test(lower);
  const isImage = /\.(jpg|jpeg|png|gif|svg|bmp|webp)$/.test(lower);

  if (isVideo) {
    const video = document.createElement('video');
    video.src = url;
    video.controls = false;
    video.muted = true;
    video.preload = 'metadata';
    wrapper.appendChild(video);
    video.addEventListener('click', () => openLightbox('video', url));
  } else if (isImage) {
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'User added media';
    wrapper.appendChild(img);
    img.addEventListener('click', () => openLightbox('image', url));
  } else {
    // generic: try to show as image (if not recognized)
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'User added media';
    wrapper.appendChild(img);
    img.addEventListener('click', () => openLightbox('image', url));
  }

  const actions = document.createElement('div');
  actions.className = 'item-actions';
  const remove = document.createElement('button');
  remove.className = 'remove-btn';
  remove.textContent = 'Remove';
  remove.addEventListener('click', () => wrapper.remove());
  actions.appendChild(remove);
  wrapper.appendChild(actions);

  return wrapper;
}

addImgBtn.addEventListener('click', () => {
  const url = imgUrl.value.trim();
  if (!url) return;
  const item = createGalleryItem(url);
  galleryGrid.prepend(item);
  imgUrl.value = '';
});

/* allow Enter key for adding */
imgUrl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addImgBtn.click();
});

/* --------------------
   Lightbox
   -------------------- */
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const closeLightbox = document.getElementById('closeLightbox');

function openLightbox(type, url) {
  lightboxContent.innerHTML = '';
  if (type === 'video') {
    const v = document.createElement('video');
    v.src = url;
    v.controls = true;
    v.autoplay = true;
    v.style.maxWidth = '100%';
    v.style.maxHeight = '80vh';
    lightboxContent.appendChild(v);
  } else {
    const img = document.createElement('img');
    img.src = url;
    img.style.maxWidth = '100%';
    img.style.maxHeight = '80vh';
    lightboxContent.appendChild(img);
  }
  lightbox.setAttribute('aria-hidden', 'false');
}

closeLightbox.addEventListener('click', () => {
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxContent.innerHTML = '';
});
/* close when clicking outside content */
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox.click();
  }
});

/* --------------------
   UX: Keep cursor as default arrow on links if desired
   (Override pointer cursor)
   -------------------- */
document.querySelectorAll('a').forEach(a => {
  // If you prefer default arrow instead of hand pointer
  a.style.cursor = 'default';
});
