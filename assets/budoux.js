  import { Parser } from 'https://cdn.jsdelivr.net/npm/budoux@0.10.2/module/parser.js';
  import { model } from 'https://cdn.jsdelivr.net/npm/budoux@0.10.2/module/data/models/ja.js';
  var parser = new Parser(model);
  document.querySelectorAll('.page p, .page td, .page h1, .page h2, .page summary, .page li, .page figcaption').forEach(function (el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(n.nodeValue)) {
        var out = [];
        parser.parse(n.nodeValue).forEach(function (c) {
          if (out.length && /[0-9０-９]$/.test(out[out.length - 1]) && /^[0-9０-９]/.test(c)) out[out.length - 1] += c;
          else out.push(c);
        });
        n.nodeValue = out.join('\u200b');
      }
    });
    el.style.wordBreak = 'keep-all';
  });
