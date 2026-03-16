// Небольшая логика: валидация формы, аккордеон FAQ, плавный скролл
document.addEventListener('DOMContentLoaded', () => {
  // Accordion FAQ
  document.querySelectorAll('.accordion').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const open = panel.style.display === 'block';
      document.querySelectorAll('.panel').forEach(p=>p.style.display='none');
      panel.style.display = open ? 'none' : 'block';
    });
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Simple appointment form handler (mailto fallback)
  const form = document.getElementById('appointment');
  const result = document.getElementById('formResult');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.phone) {
      result.classList.remove('hidden'); result.textContent = 'Пожалуйста, укажите имя и телефон.';
      return;
    }
    // Попытка открыть почтовый клиент с заполненной темой/текстом
    const subject = encodeURIComponent('Запись на приём: ' + data.service);
    const body = encodeURIComponent(`Имя: ${data.name}\nТелефон: ${data.phone}\nУслуга: ${data.service}\nКомментарий: ${data.message || ''}`);
    window.location.href = `mailto:info@vetcare.example?subject=${subject}&body=${body}`;
    result.classList.remove('hidden'); result.textContent = 'Открылся почтовый клиент. Если он не открылся, напишите на info@vetcare.example или позвоните.';
  });
});
