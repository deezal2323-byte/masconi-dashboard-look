// Full Tee It Up flow — design only, sample data, both paths
(function() {
  const RAW = "https://raw.githubusercontent.com/deezal2323-byte/masconi-dashboard-look/main/images/";
  const screens = {
    landing: {
      title: "Tee It Up — Landing",
      img: RAW + "DESKTOP_FILES__AREA__CREATE_MATCH_WAITING_FOR_CATALOG__TEE_IT_UP_SCREEN_1_V7.webp",
      note: "Landing with series cards + Start a New Series. Sample data."
    },
    what: {
      title: "What are we playing?",
      img: RAW + "DESKTOP_FILES__AREA__CREATE_MATCH__CREATE_MATCH_SCREEN_2_WHAT_ARE_WE_PLAYING.webp",
      note: "New Series path."
    },
    who: {
      title: "Who's playing?",
      img: RAW + "DESKTOP_FILES__AREA__CREATE_MATCH__CREATE_MATCH_SCREEN_3_WHOS_PLAYING_V3.webp",
      note: "New Series path."
    },
    howlong: {
      title: "How long?",
      img: RAW + "DESKTOP_FILES__AREA__CREATE_MATCH__CREATE_MATCH_SCREEN_3C_HOW_LONG.webp",
      note: "New Series path."
    },
    course: {
      title: "Course",
      img: RAW + "DESKTOP_FILES__AREA__CREATE_MATCH__CREATE_MATCH_SCREEN_4_PICK_YOUR_COURSE.webp",
      note: "Both paths. Existing course screen (new search not designed yet)."
    },
    tees: {
      title: "Tees and handicaps",
      img: RAW + "DESKTOP_FILES__AREA__CREATE_MATCH__CREATE_MATCH_SCREEN_5_TEES_HANDICAPS.webp",
      note: "Both paths."
    },
    first: {
      title: "First tee / Ready",
      img: RAW + "DESKTOP_FILES__AREA__CREATE_MATCH__CREATE_MATCH_SCREEN_6_FIRST_TEE_V4.webp",
      note: "Final setup screen. Next is rebuild splash + scorecard choice."
    },
    splash: {
      title: "Ready to play — Splash",
      img: null,
      note: "Rebuild splash + scorecard choice (Gold / Modern / Gold Light) goes here. Sample match. Drawing only."
    }
  };

  let history = [];
  let current = null;
  let viewer = null;

  function ensureViewer() {
    if (viewer) return;
    viewer = document.createElement('div');
    viewer.id = 'flow-viewer';
    viewer.style.cssText = 'position:fixed;inset:0;background:#070B09;z-index:9999;display:none;flex-direction:column;color:#fff;font-family:inherit;overflow:auto;-webkit-overflow-scrolling:touch;';
    viewer.innerHTML = `
      <div style="position:sticky;top:0;background:#070B09;padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;z-index:2;flex-wrap:wrap;">
        <button id="flow-back" style="background:#1E7A4A;color:#fff;border:0;border-radius:10px;padding:12px 16px;font-size:16px;min-height:44px;cursor:pointer;">← Back</button>
        <span id="flow-title" style="font-weight:700;font-size:15px;text-align:center;flex:1;"></span>
        <button id="flow-dash" style="background:#2c4236;color:#fff;border:0;border-radius:10px;padding:12px 16px;font-size:16px;min-height:44px;cursor:pointer;">Dashboard</button>
      </div>
      <div id="flow-content" style="flex:1;display:flex;flex-direction:column;align-items:center;padding:10px 0 40px;"></div>
    `;
    document.body.appendChild(viewer);
    document.getElementById('flow-back').onclick = goBack;
    document.getElementById('flow-dash').onclick = () => { hide(); history = []; };
  }

  function show(key, fromPath) {
    ensureViewer();
    current = key;
    history.push(key);
    const s = screens[key];
    document.getElementById('flow-title').textContent = s.title;
    const content = document.getElementById('flow-content');
    content.innerHTML = '';
    if (s.img) {
      const img = document.createElement('img');
      img.src = s.img;
      img.style.cssText = 'width:100%;max-width:390px;height:auto;display:block;border-radius:0;';
      img.onerror = () => { img.alt = 'Image failed to load'; img.style.background = '#111'; img.style.minHeight = '400px'; };
      content.appendChild(img);
    } else {
      const box = document.createElement('div');
      box.style.cssText = 'width:100%;max-width:390px;min-height:500px;background:#0a130e;border:1px solid #2c4236;border-radius:16px;padding:24px;text-align:center;margin-top:20px;';
      box.innerHTML = `<div style="font-size:22px;font-weight:700;margin-bottom:12px;">Ready to play</div>
        <div style="color:#D9B45B;margin-bottom:20px;">Sample match: Willie vs Tuna · Mississippi National</div>
        <div style="font-size:16px;line-height:1.5;">Rebuild splash + scorecard choice<br>(Gold · Modern · Gold Light)<br>goes here next.</div>`;
      content.appendChild(box);
    }
    const note = document.createElement('div');
    note.style.cssText = 'margin:16px 20px;text-align:center;color:#D9B45B;font-size:14px;max-width:360px;';
    note.textContent = s.note + ' Sample numbers. No live data.';
    content.appendChild(note);

    // Path buttons
    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:12px 16px;';
    if (key === 'landing') {
      btns.innerHTML = `
        <button class="path" data-to="what" style="background:#3DDC84;color:#070B09;border:0;border-radius:10px;padding:14px 20px;font-weight:700;font-size:16px;min-height:48px;">Start a New Series</button>
        <button class="path" data-to="course" style="background:#1E7A4A;color:#fff;border:0;border-radius:10px;padding:14px 20px;font-weight:700;font-size:16px;min-height:48px;">Play Now (sample series)</button>`;
    } else if (key === 'what') {
      btns.innerHTML = `<button class="path" data-to="who" style="background:#3DDC84;color:#070B09;border:0;border-radius:10px;padding:14px 24px;font-weight:700;font-size:16px;min-height:48px;">Next</button>`;
    } else if (key === 'who') {
      btns.innerHTML = `<button class="path" data-to="howlong" style="background:#3DDC84;color:#070B09;border:0;border-radius:10px;padding:14px 24px;font-weight:700;font-size:16px;min-height:48px;">Next</button>`;
    } else if (key === 'howlong') {
      btns.innerHTML = `<button class="path" data-to="course" style="background:#3DDC84;color:#070B09;border:0;border-radius:10px;padding:14px 24px;font-weight:700;font-size:16px;min-height:48px;">Next</button>`;
    } else if (key === 'course') {
      btns.innerHTML = `<button class="path" data-to="tees" style="background:#3DDC84;color:#070B09;border:0;border-radius:10px;padding:14px 24px;font-weight:700;font-size:16px;min-height:48px;">Next</button>`;
    } else if (key === 'tees') {
      btns.innerHTML = `<button class="path" data-to="first" style="background:#3DDC84;color:#070B09;border:0;border-radius:10px;padding:14px 24px;font-weight:700;font-size:16px;min-height:48px;">Next</button>`;
    } else if (key === 'first') {
      btns.innerHTML = `<button class="path" data-to="splash" style="background:#D9B45B;color:#070B09;border:0;border-radius:10px;padding:14px 24px;font-weight:700;font-size:16px;min-height:48px;">I'm ready to play</button>`;
    }
    content.appendChild(btns);
    btns.querySelectorAll('.path').forEach(b => {
      b.onclick = () => show(b.dataset.to);
    });

    viewer.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function goBack() {
    if (history.length <= 1) { hide(); return; }
    history.pop();
    const prev = history.pop();
    show(prev);
  }

  function hide() {
    if (viewer) viewer.style.display = 'none';
    document.body.style.overflow = '';
    history = [];
    current = null;
  }

  // Wire dashboard Tee It Up
  document.querySelectorAll('.tile.tee').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      history = [];
      show('landing');
    });
  });

  console.log('Full Tee It Up flow loaded');
})();
