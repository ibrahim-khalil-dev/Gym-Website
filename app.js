// Simple parallax tilt effect for cluster
(function(){
  const cluster = document.getElementById('cluster');
  const rect = () => cluster.getBoundingClientRect();

  function onMove(e){
    if(window.innerWidth < 900) return;
    const r = rect();
    const cx = r.left + r.width/2;
    const cy = r.top + r.height/2;
    const dx = (e.clientX - cx) / r.width;
    const dy = (e.clientY - cy) / r.height;
    const rotateY = dx * 6;
    const rotateX = -dy * 6;
    cluster.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function reset(){
    cluster.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  }

  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseleave', reset);
  window.addEventListener('blur', reset);

  // Accessible keyboard outline
  window.addEventListener('keydown', function(e){
    if(e.key === 'Tab') document.body.classList.add('user-is-tabbing');
  });
})();
