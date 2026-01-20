// Mobile drawer
const menuBtn = document.getElementById('menuBtn');
const drawer = document.getElementById('drawer');

const closeDrawer = () => {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
};

menuBtn?.addEventListener('click', () => {
  const isOpen = drawer.classList.toggle('open');
  drawer.setAttribute('aria-hidden', String(!isOpen));
});

drawer?.addEventListener('click', (e) => {
  if (e.target === drawer) closeDrawer();
});

drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Footer year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Booking form -> generate email + WhatsApp copy (no server needed)
const form = document.getElementById('bookingForm');
const hint = document.getElementById('bookingHint');
const waBox = document.getElementById('waText');

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const type = document.getElementById('bType').value;
  const name = (document.getElementById('bName').value || '').trim() || '你好';
  const contact = (document.getElementById('bContact').value || '').trim() || '（未填写）';
  const space = (document.getElementById('bSpace').value || '').trim() || '（未填写）';
  const time = (document.getElementById('bTime').value || '').trim() || '（未填写）';
  const people = (document.getElementById('bPeople').value || '').trim() || '（未填写）';
  const note = (document.getElementById('bNote').value || '').trim() || '（未填写）';

  const subject = encodeURIComponent(`【${type}】${space} / ${time}`);
  const bodyText =
`${name}，你好：\n\n我想提交一个${type}请求。\n\n联系方式：${contact}\n场地/活动：${space}\n日期与时间：${time}\n人数：${people}\n补充说明：\n${note}\n\n谢谢！`;

  const body = encodeURIComponent(bodyText);

  // TODO: Replace with your real center inbox
  const to = 'hello@example.com';
  const mailto = `mailto:${to}?subject=${subject}&body=${body}`;

  const waText = `你好，我想提交一个${type}请求：\n- 称呼：${name}\n- 联系方式：${contact}\n- 场地/活动：${space}\n- 时间：${time}\n- 人数：${people}\n- 说明：${note}\n谢谢！`;

  if (hint) {
    hint.innerHTML = `已生成：<a href="${mailto}" style="text-decoration:underline; text-decoration-color: rgba(176,141,87,.45)">点击打开邮件</a>（把收件人改成中心邮箱即可）`;
  }

  if (waBox) {
    waBox.style.display = 'block';
    waBox.value = waText;
    waBox.focus();
    waBox.select();
  }
});
