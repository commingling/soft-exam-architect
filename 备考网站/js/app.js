document.addEventListener('DOMContentLoaded', function() {
  // 高亮当前导航
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar nav a').forEach(function(a) {
    if (a.getAttribute('href') === current) {
      a.classList.add('active');
    }
  });
});
