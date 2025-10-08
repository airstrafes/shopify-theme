// Global JavaScript
console.log('V3 Demo Theme loaded');

// Custom cursor
document.addEventListener('DOMContentLoaded', function() {
  const cursor = document.getElementById('custom-cursor');
  if (cursor) {
    document.addEventListener('mousemove', function(e) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
  }
});
