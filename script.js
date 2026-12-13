const toast = document.getElementById('toast');
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

const postDialog = document.getElementById('postDialog');
const loginDialog = document.getElementById('loginDialog');
document.getElementById('startPost').addEventListener('click', () => postDialog.showModal());
document.getElementById('shareStory').addEventListener('click', () => postDialog.showModal());
document.getElementById('loginBtn').addEventListener('click', () => loginDialog.showModal());
document.getElementById('postForm').addEventListener('submit', event => {
  event.preventDefault();
  const title = document.getElementById('postTitle').value.trim();
  if (!title) return;
  postDialog.close();
  event.currentTarget.reset();
  notify('تسجلات فكرتك! النشر غادي يكون متاح ملي يتربط الموقع بالسيرفر.');
});
document.querySelector('.login-submit').addEventListener('click', event => {
  event.preventDefault();
  loginDialog.close();
  notify('تسجيل الدخول غادي يتفعل ملي نربطو الحسابات.');
});

document.querySelectorAll('.filter').forEach(filter => filter.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  filter.classList.add('active');
  document.querySelectorAll('.story-card').forEach(card => {
    card.hidden = filter.dataset.filter !== 'all' && card.dataset.kind !== filter.dataset.filter;
  });
}));

document.querySelectorAll('.bookmark').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('saved');
  button.textContent = button.classList.contains('saved') ? '♥' : '♧';
  notify(button.classList.contains('saved') ? 'تحفظات عندك الحكاية.' : 'تحيدات من المحفوظات.');
}));
document.querySelectorAll('.join-room').forEach(button => button.addEventListener('click', () => {
  notify('هاد الغرفة كتسناك! التسجيل والنقاشات غادي يتفعّلو فالنسخة الكاملة.');
}));

document.querySelector('.search-trigger').addEventListener('click', () => {
  const term = prompt('قلب على غرفة، حكاية، ولا موضوع:');
  if (term?.trim()) notify(`قلبنا على «${term.trim()}» — البحث غادي يتربط ملي يكون المحتوى مباشر.`);
});
document.querySelector('.mobile-menu').addEventListener('click', () => {
  document.querySelector('.main-nav').classList.toggle('open');
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => document.querySelector('.main-nav').classList.remove('open')));

document.getElementById('moreStories').addEventListener('click', () => notify('قريباً: مزيد من الحكايات والنقاشات من المجتمع.'));
