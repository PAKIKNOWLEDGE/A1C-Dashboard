(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* Typewriter motto: short hard cadence, solid cursor while typing, blink when done.
     Respects prefers-reduced-motion (full text stays visible, cursor hidden via CSS). */
  const typeEl = $('[data-typewriter]');
  if (typeEl) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const full = typeEl.dataset.text || typeEl.textContent || '';
    if (!reduce && full) {
      const chars = Array.from(full);
      const host = typeEl.closest('.hero-motto');
      typeEl.textContent = '';
      if (host) host.classList.add('is-typing');
      let i = 0;
      const step = () => {
        typeEl.textContent += chars[i++];
        if (i < chars.length) {
          setTimeout(step, 95);
        } else if (host) {
          host.classList.remove('is-typing');
          document.dispatchEvent(new CustomEvent('a1c:typed'));
        }
      };
      setTimeout(step, 260);
    }
  }

  /* Optional mascot slot: frame swaps only (no continuous motion).
     Hover/focus → happy, click → shy, late night (23–6) or 45s idle → sleepy, otherwise daily.
     Under prefers-reduced-motion the default daily frame stays static. */
  const mascot = $('[data-mascot]');
  if (mascot) {
    const img = $('.mascot-img', mascot);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames = {
      daily: mascot.dataset.daily,
      happy: mascot.dataset.happy,
      shy: mascot.dataset.shy,
      sleepy: mascot.dataset.sleepy,
    };
    let idleTimer = 0;
    let resetTimer = 0;
    let walkTimer = 0;
    let walkStop = 0;
    let firstWalk = true;
    const show = (name) => {
      const src = frames[name];
      if (!src || !img) return;
      img.src = src;
      mascot.dataset.state = name;
    };
    const stopWalk = () => {
      clearTimeout(walkStop);
      mascot.classList.remove('is-walking');
    };
    const baseState = () => {
      const hour = new Date().getHours();
      return (hour >= 23 || hour < 6) && frames.sleepy ? 'sleepy' : 'daily';
    };
    if (!reduceMotion && img) {
      const scheduleWalk = () => {
        clearTimeout(walkTimer);
        const delay = firstWalk ? 7000 : 14000 + Math.random() * 8000;
        firstWalk = false;
        walkTimer = setTimeout(() => {
          if (mascot.dataset.state === 'daily' && !document.hidden) {
            mascot.classList.add('is-walking');
            clearTimeout(walkStop);
            walkStop = setTimeout(() => mascot.classList.remove('is-walking'), 5200);
          }
          scheduleWalk();
        }, delay);
      };
      const armIdle = () => {
        clearTimeout(idleTimer);
        if (frames.sleepy) {
          idleTimer = setTimeout(() => {
            stopWalk();
            show('sleepy');
          }, 45000);
        }
      };
      const cheer = (ms) => {
        clearTimeout(resetTimer);
        stopWalk();
        show(frames.happy ? 'happy' : baseState());
        resetTimer = setTimeout(() => show(baseState()), ms);
        armIdle();
      };
      const greet = () => cheer(1800);
      mascot.addEventListener('mouseenter', greet);
      mascot.addEventListener('focus', greet);
      const settle = () => {
        clearTimeout(resetTimer);
        show(baseState());
        armIdle();
      };
      mascot.addEventListener('mouseleave', settle);
      mascot.addEventListener('blur', settle);
      mascot.addEventListener('click', () => {
        clearTimeout(resetTimer);
        stopWalk();
        show(frames.shy ? 'shy' : baseState());
        resetTimer = setTimeout(() => show(baseState()), 1400);
        armIdle();
      });
      document.addEventListener('a1c:typed', () => {
        if (!document.hidden) cheer(1800);
      });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          clearTimeout(idleTimer);
          clearTimeout(resetTimer);
          stopWalk();
          show(baseState());
        } else {
          armIdle();
        }
      });
      show(baseState());
      armIdle();
      scheduleWalk();
    }
  }

  /* Wrap prose tables for horizontal scrolling */
  $$('.prose table').forEach((table) => {
    if (table.parentElement && table.parentElement.classList.contains('table-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  /* Copy buttons and long-code collapse on code blocks */
  $$('.prose .highlight').forEach((block) => {
    const code = $('pre code', block);
    if (!code) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'COPY';
    btn.setAttribute('aria-label', '复制代码');
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.textContent = 'COPIED';
        btn.classList.add('is-copied');
      } catch {
        btn.textContent = 'FAILED';
      }
      setTimeout(() => {
        btn.textContent = 'COPY';
        btn.classList.remove('is-copied');
      }, 1400);
    });
    block.appendChild(btn);

    const lines = code.innerText.replace(/\n$/, '').split('\n').length;
    if (lines > 50) {
      const pre = $('pre', block);
      const expand = document.createElement('button');
      expand.type = 'button';
      expand.className = 'code-expand';
      expand.setAttribute('aria-expanded', 'false');
      const setLabel = (open) => {
        expand.textContent = open ? '收起代码' : `展开全部 ${lines} 行`;
        expand.setAttribute('aria-expanded', String(open));
      };
      const applyHeight = () => {
        if (!block.classList.contains('is-collapsed')) {
          pre.style.maxHeight = '';
          return;
        }
        const codeStyle = getComputedStyle(code);
        const preStyle = getComputedStyle(pre);
        const lineHeight = parseFloat(codeStyle.lineHeight) || parseFloat(codeStyle.fontSize) * 1.7;
        const padding = parseFloat(preStyle.paddingTop) + parseFloat(preStyle.paddingBottom);
        pre.style.maxHeight = `${Math.ceil(lineHeight * 50 + padding)}px`;
      };
      setLabel(false);
      block.classList.add('is-collapsed');
      applyHeight();
      expand.addEventListener('click', () => {
        const collapsed = block.classList.toggle('is-collapsed');
        setLabel(!collapsed);
        applyHeight();
      });
      block.appendChild(expand);
    }
  });

  /* TOC scroll spy */
  const tocLinks = $$('.toc a');
  if (tocLinks.length) {
    const map = new Map();
    tocLinks.forEach((a) => {
      let id = '';
      try { id = decodeURIComponent(a.hash.slice(1)); } catch { id = a.hash.slice(1); }
      const heading = document.getElementById(id);
      if (heading) map.set(heading, a);
    });
    const headings = [...map.keys()];
    if (headings.length) {
      const setActive = (link) => tocLinks.forEach((a) => a.classList.toggle('is-active', a === link));
      let ticking = false;
      const update = () => {
        ticking = false;
        const y = window.scrollY + 120;
        let current = headings[0];
        for (const h of headings) {
          if (h.getBoundingClientRect().top + window.scrollY <= y) current = h;
          else break;
        }
        setActive(map.get(current) || null);
      };
      window.addEventListener('scroll', () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      }, { passive: true });
      update();
    }
  }

  /* Local search */
  const root = $('[data-search]');
  if (root) {
    const input = $('#search-input', root);
    const status = $('[data-search-status]', root);
    const results = $('[data-search-results]', root);
    const empty = $('[data-search-empty]', root);
    const indexUrl = root.dataset.index || '/index.json';
    let index = null;
    let timer = 0;

    const loadIndex = async () => {
      if (index) return index;
      const res = await fetch(indexUrl, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('index request failed');
      index = await res.json();
      return index;
    };

    const highlight = (text, terms) => {
      const frag = document.createDocumentFragment();
      const str = String(text || '');
      const lower = str.toLowerCase();
      if (!terms.length) {
        frag.appendChild(document.createTextNode(str));
        return frag;
      }
      let pos = 0;
      while (pos < str.length) {
        let best = -1;
        let bestLen = 0;
        for (const t of terms) {
          const i = lower.indexOf(t, pos);
          if (i !== -1 && (best === -1 || i < best)) {
            best = i;
            bestLen = t.length;
          }
        }
        if (best === -1) {
          frag.appendChild(document.createTextNode(str.slice(pos)));
          break;
        }
        if (best > pos) frag.appendChild(document.createTextNode(str.slice(pos, best)));
        const mark = document.createElement('mark');
        mark.textContent = str.slice(best, best + bestLen);
        frag.appendChild(mark);
        pos = best + bestLen;
      }
      return frag;
    };

    const render = (items, query, total) => {
      results.replaceChildren();
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      if (query) {
        status.textContent = `// RESULT　${items.length} / ${total} MATCH${items.length === 1 ? '' : 'ES'}　「${query}」`;
        empty.hidden = items.length !== 0;
      } else {
        status.textContent = `// INDEX READY　${total} POSTS　·　最近更新`;
        empty.hidden = true;
      }
      for (const it of items) {
        const a = document.createElement('a');
        a.className = 'search-result';
        a.href = it.permalink;

        const date = document.createElement('span');
        date.className = 'search-result-date';
        date.textContent = it.date || '';

        const title = document.createElement('span');
        title.className = 'search-result-title';
        title.appendChild(highlight(it.title, terms));

        const desc = document.createElement('span');
        desc.className = 'search-result-desc';
        const text = it.description || (it.content ? String(it.content).slice(0, 110) : '');
        desc.appendChild(highlight(text, terms));

        a.append(date, title, desc);
        results.appendChild(a);
      }
    };

    const runSearch = async () => {
      const all = await loadIndex();
      const q = input.value.trim();
      const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      let items;
      if (!terms.length) {
        items = all.slice(0, 8);
      } else {
        items = all
          .map((it) => {
            const tags = (it.tags || []).join(' ');
            const hay = `${it.title || ''} ${it.description || ''} ${tags} ${it.content || ''}`.toLowerCase();
            if (!terms.every((t) => hay.includes(t))) return null;
            let score = 0;
            const title = String(it.title || '').toLowerCase();
            const desc = String(it.description || '').toLowerCase();
            const tagLower = tags.toLowerCase();
            for (const t of terms) {
              if (title.includes(t)) score += 4;
              if (tagLower.includes(t)) score += 2;
              if (desc.includes(t)) score += 1;
            }
            return { it, score };
          })
          .filter(Boolean)
          .sort((a, b) => b.score - a.score)
          .slice(0, 30)
          .map((x) => x.it);
      }
      render(items, q, all.length);
    };

    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(runSearch, 110);
    });

    document.addEventListener('keydown', (e) => {
      const el = document.activeElement;
      const typing = el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        input.focus();
      }
      if (e.key === 'Escape' && el === input) {
        input.value = '';
        input.blur();
        runSearch();
      }
    });

    runSearch().catch(() => {
      status.textContent = '// INDEX UNAVAILABLE　搜索索引加载失败';
    });
  }

  /* Mermaid diagrams: render locally when the bundled runtime is loaded. */
  const mermaidNodes = $$('.prose pre.mermaid');
  if (mermaidNodes.length && typeof window.mermaid !== 'undefined') {
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      fontFamily: '"Outfit", "Segoe UI", system-ui, sans-serif',
      flowchart: { useMaxWidth: false },
      sequence: { useMaxWidth: false },
      gantt: { useMaxWidth: false },
      themeVariables: {
        darkMode: true,
        background: '#141414',
        primaryColor: '#1f1f1f',
        primaryTextColor: '#fafafa',
        primaryBorderColor: '#626262',
        lineColor: '#8a8a8a',
        secondaryColor: '#282828',
        tertiaryColor: '#000000',
        clusterBkg: '#1a1a1a',
        clusterBorder: '#383838',
        edgeLabelBackground: '#141414',
        fontSize: '14px',
      },
    });
    window.mermaid.run({ querySelector: '.prose pre.mermaid' }).catch(() => {});
  }
})();
