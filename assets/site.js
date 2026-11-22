  var btn = document.querySelector('.theme');
  function label() { btn.textContent = document.documentElement.dataset.theme === 'dark' ? 'Light' : 'Dark'; }
  label();
  btn.onclick = function () {
    var t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
    label();
  };
  document.querySelectorAll('.page p, .page td, .page h1, .page summary, .page li, .page figcaption').forEach(function (el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var re = /[（(][^（）()]{1,16}[）)]/g, text = n.nodeValue, m, last = 0, frag = document.createDocumentFragment();
      while ((m = re.exec(text))) {
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var span = document.createElement('span');
        span.className = 'nw';
        span.textContent = m[0];
        frag.appendChild(span);
        last = m.index + m[0].length;
      }
      if (last === 0) return;
      frag.appendChild(document.createTextNode(text.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  });
