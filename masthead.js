(function(){var h=document.querySelector('.site-header');if(!h||h.querySelector('.dateline'))return;
var d=document.createElement('div');d.className='dateline';
d.textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
h.insertBefore(d,h.firstChild);})();
