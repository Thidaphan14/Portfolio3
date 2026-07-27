// เติมปีปัจจุบันในส่วนท้ายเว็บเพจโดยอัตโนมัติ
document.addEventListener('DOMContentLoaded', function () {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
  console.log('Portfolio ของฐิดาพรรณ์พร้อมแล้ว!');
});
