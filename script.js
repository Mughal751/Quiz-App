(function(){
  "use strict";

  /* ---------------- Question Bank ---------------- */
  const BANK = [
    // CHRONICLES
    {cat:"Chronicles", diff:"easy", q:"Who was the first Emperor of Rome?", o:["Julius Caesar","Augustus","Nero","Trajan"], a:1},
    {cat:"Chronicles", diff:"easy", q:"In which year did the Second World War end?", o:["1943","1945","1947","1950"], a:1},
    {cat:"Chronicles", diff:"easy", q:"Which ancient wonder stood in the city of Alexandria?", o:["Colossus of Rhodes","Hanging Gardens","Lighthouse of Alexandria","Temple of Artemis"], a:2},
    {cat:"Chronicles", diff:"medium", q:"The Magna Carta was sealed in which year?", o:["1066","1215","1492","1776"], a:1},
    {cat:"Chronicles", diff:"medium", q:"Which empire was founded by Genghis Khan?", o:["Ottoman Empire","Mongol Empire","Persian Empire","Byzantine Empire"], a:1},
    {cat:"Chronicles", diff:"medium", q:"The Renaissance first flourished in which country?", o:["France","England","Italy","Spain"], a:2},
    {cat:"Chronicles", diff:"hard", q:"The Peace of Westphalia brought an end to which conflict?", o:["Hundred Years' War","Thirty Years' War","Napoleonic Wars","War of the Roses"], a:1},
    {cat:"Chronicles", diff:"hard", q:"Who was the last active Pharaoh of Egypt?", o:["Nefertiti","Cleopatra VII","Hatshepsut","Ramesses II"], a:1},

    // NATURAL PHILOSOPHY
    {cat:"Natural Philosophy", diff:"easy", q:"What gas do plants draw in for photosynthesis?", o:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], a:2},
    {cat:"Natural Philosophy", diff:"easy", q:"How many planets orbit our Sun?", o:["Seven","Eight","Nine","Ten"], a:1},
    {cat:"Natural Philosophy", diff:"easy", q:"What is the chemical symbol for gold?", o:["Ag","Au","Gd","Go"], a:1},
    {cat:"Natural Philosophy", diff:"medium", q:"Who proposed the theory of general relativity?", o:["Isaac Newton","Albert Einstein","Niels Bohr","Galileo Galilei"], a:1},
    {cat:"Natural Philosophy", diff:"medium", q:"Which organelle is known as the powerhouse of the cell?", o:["Nucleus","Ribosome","Mitochondrion","Golgi Apparatus"], a:2},
    {cat:"Natural Philosophy", diff:"medium", q:"Which element bears the atomic number 1?", o:["Helium","Hydrogen","Lithium","Oxygen"], a:1},
    {cat:"Natural Philosophy", diff:"hard", q:"Which particle mediates the electromagnetic force?", o:["Gluon","Photon","Boson","Neutrino"], a:1},
    {cat:"Natural Philosophy", diff:"hard", q:"What term describes a substance that speeds a reaction without being consumed?", o:["Reagent","Catalyst","Solvent","Isotope"], a:1},

    // CARTOGRAPHY
    {cat:"Cartography", diff:"easy", q:"Which is the longest river in the world?", o:["Amazon","Nile","Yangtze","Mississippi"], a:1},
    {cat:"Cartography", diff:"easy", q:"On which continent does the Sahara Desert lie?", o:["Asia","Africa","Australia","South America"], a:1},
    {cat:"Cartography", diff:"easy", q:"Which is the smallest sovereign country in the world?", o:["Monaco","San Marino","Vatican City","Liechtenstein"], a:2},
    {cat:"Cartography", diff:"medium", q:"Which mountain range is often cited as the boundary between Europe and Asia?", o:["The Alps","The Andes","The Ural Mountains","The Himalayas"], a:2},
    {cat:"Cartography", diff:"medium", q:"Which country claims the most time zones, owing to its overseas territories?", o:["Russia","United States","France","China"], a:2},
    {cat:"Cartography", diff:"medium", q:"The Strait of Gibraltar connects the Atlantic Ocean to which sea?", o:["The Red Sea","The Mediterranean Sea","The Black Sea","The Caspian Sea"], a:1},
    {cat:"Cartography", diff:"hard", q:"Which African nation was historically known as Abyssinia?", o:["Kenya","Ethiopia","Sudan","Somalia"], a:1},
    {cat:"Cartography", diff:"hard", q:"Which sea is bounded not by land, but entirely by ocean currents?", o:["The Sargasso Sea","The Caspian Sea","The Dead Sea","The Coral Sea"], a:0},

    // LETTERS
    {cat:"Letters", diff:"easy", q:"Who wrote the tragedy \"Romeo and Juliet\"?", o:["Charles Dickens","William Shakespeare","Mark Twain","Jane Austen"], a:1},
    {cat:"Letters", diff:"easy", q:"What is the first novel in the Harry Potter series?", o:["Chamber of Secrets","Philosopher's Stone","Goblet of Fire","Order of the Phoenix"], a:1},
    {cat:"Letters", diff:"easy", q:"Who is the author of \"Pride and Prejudice\"?", o:["Emily Brontë","Jane Austen","Virginia Woolf","George Eliot"], a:1},
    {cat:"Letters", diff:"medium", q:"\"Call me Ishmael\" opens which novel?", o:["Moby-Dick","Treasure Island","The Old Man and the Sea","Robinson Crusoe"], a:0},
    {cat:"Letters", diff:"medium", q:"Who authored \"One Hundred Years of Solitude\"?", o:["Pablo Neruda","Gabriel García Márquez","Jorge Luis Borges","Isabel Allende"], a:1},
    {cat:"Letters", diff:"medium", q:"In Greek tradition, who is credited with the \"Iliad\" and the \"Odyssey\"?", o:["Sophocles","Homer","Virgil","Euripides"], a:1},
    {cat:"Letters", diff:"hard", q:"Which Russian author wrote \"Crime and Punishment\"?", o:["Leo Tolstoy","Anton Chekhov","Fyodor Dostoevsky","Ivan Turgenev"], a:2},
    {cat:"Letters", diff:"hard", q:"Who wrote the dystopian novel \"Brave New World\"?", o:["George Orwell","Ray Bradbury","Aldous Huxley","H. G. Wells"], a:2},
  ];

  const CHAMBERS = [
    {key:"Chronicles", glyph:"🏛", desc:"Empires, wars & the ages of man"},
    {key:"Natural Philosophy", glyph:"⚗️", desc:"Matter, motion & the laws of nature"},
    {key:"Cartography", glyph:"🗺️", desc:"Rivers, realms & the shape of the earth"},
    {key:"Letters", glyph:"🖋️", desc:"Novels, verse & the written word"},
    {key:"Grand Archive", glyph:"📜", desc:"A mixed trial from every chamber"},
  ];

  const DIFFICULTIES = [
    {key:"apprentice", label:"Apprentice", time:18, mult:1},
    {key:"scholar", label:"Scholar", time:13, mult:1.5},
    {key:"sage", label:"Sage", time:9, mult:2},
  ];

  /* ---------------- State ---------------- */
  let state = {
    chamber:null,
    difficulty:null,
    questions:[],
    idx:0,
    score:0,
    streak:0,
    bestStreak:0,
    correctCount:0,
    hintUsed:false,
    timeLeft:0,
    timerId:null,
    locked:false,
  };

  const $ = (id)=>document.getElementById(id);

  /* ---------------- Start Screen build ---------------- */
  const chamberGrid = $("chamberGrid");
  CHAMBERS.forEach(c=>{
    const el = document.createElement("div");
    el.className = "chamber-card";
    el.innerHTML = `<span class="glyph">${c.glyph}</span><span class="name">${c.key}</span><div class="desc">${c.desc}</div>`;
    el.addEventListener("click", ()=>{
      document.querySelectorAll(".chamber-card").forEach(x=>x.classList.remove("selected"));
      el.classList.add("selected");
      state.chamber = c.key;
      checkReady();
    });
    chamberGrid.appendChild(el);
  });

  const diffRow = $("diffRow");
  DIFFICULTIES.forEach(d=>{
    const btn = document.createElement("button");
    btn.className = "diff-btn";
    btn.textContent = `${d.label}  ·  ${d.time}s`;
    btn.addEventListener("click", ()=>{
      document.querySelectorAll(".diff-btn").forEach(x=>x.classList.remove("selected"));
      btn.classList.add("selected");
      state.difficulty = d;
      checkReady();
    });
    diffRow.appendChild(btn);
  });

  function checkReady(){
    $("beginBtn").disabled = !(state.chamber && state.difficulty);
  }

  $("beginBtn").addEventListener("click", startQuiz);

  /* ---------------- Quiz Flow ---------------- */
  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }

  function startQuiz(){
    let pool;
    if(state.chamber === "Grand Archive"){
      pool = shuffle(BANK).slice(0,12);
    } else {
      pool = shuffle(BANK.filter(q=>q.cat===state.chamber));
    }
    state.questions = pool;
    state.idx = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correctCount = 0;
    state.hintUsed = false;

    switchScreen("screen-quiz");
    loadQuestion();
  }

  function switchScreen(id){
    document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
    $(id).classList.add("active");
  }

  function loadQuestion(){
    state.locked = false;
    const q = state.questions[state.idx];
    $("catTag").textContent = q.cat;
    $("progressLabel").textContent = `Leaf ${state.idx+1} of ${state.questions.length}`;
    $("progressFill").style.width = `${(state.idx/state.questions.length)*100}%`;

    const words = q.q.split(" ");
    const first = words[0];
    $("dropCap").textContent = first.charAt(0);
    $("questionText").textContent = " " + first.slice(1) + " " + words.slice(1).join(" ");

    const optWrap = $("optionsWrap");
    optWrap.innerHTML = "";
    const letters = ["A","B","C","D"];
    q.o.forEach((opt, i)=>{
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerHTML = `<span class="letter">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener("click", ()=>selectOption(i, btn));
      optWrap.appendChild(btn);
    });

    $("hintBtn").disabled = state.hintUsed;
    $("hintBtn").textContent = state.hintUsed ? "🔍 Archive Consulted" : "🔍 Consult the Archive (1 use)";
    $("nextBtn").classList.remove("show");

    $("scoreVal").textContent = state.score;
    $("streakVal").textContent = state.streak;

    startTimer();
  }

  function startTimer(){
    clearInterval(state.timerId);
    state.timeLeft = state.difficulty.time;
    updateCandle();
    state.timerId = setInterval(()=>{
      state.timeLeft--;
      updateCandle();
      if(state.timeLeft <= 0){
        clearInterval(state.timerId);
        handleTimeout();
      }
    }, 1000);
  }

  function updateCandle(){
    const pct = Math.max(0,(state.timeLeft/state.difficulty.time)*100);
    const fill = $("candleFill");
    fill.style.width = pct + "%";
    fill.style.background = pct < 30
      ? "linear-gradient(90deg, #7A2020, #a63b3b)"
      : "linear-gradient(90deg, var(--gold), #f0c14b)";
  }

  function handleTimeout(){
    if(state.locked) return;
    state.locked = true;
    state.streak = 0;
    const q = state.questions[state.idx];
    const opts = document.querySelectorAll(".option");
    opts.forEach((el,i)=>{
      el.disabled = true;
      if(i===q.a) el.classList.add("correct");
    });
    showStamp(false);
    revealNext();
  }

  $("hintBtn").addEventListener("click", ()=>{
    if(state.hintUsed || state.locked) return;
    state.hintUsed = true;
    const q = state.questions[state.idx];
    const opts = document.querySelectorAll(".option");
    const wrongIdxs = [0,1,2,3].filter(i=>i!==q.a);
    const remove = wrongIdxs[Math.floor(Math.random()*wrongIdxs.length)];
    opts[remove].classList.add("faded");
    opts[remove].disabled = true;
    $("hintBtn").disabled = true;
    $("hintBtn").textContent = "🔍 Archive Consulted";
  });

  function selectOption(i, btn){
    if(state.locked) return;
    state.locked = true;
    clearInterval(state.timerId);

    const q = state.questions[state.idx];
    const opts = document.querySelectorAll(".option");
    const correct = i === q.a;

    opts.forEach(el=>el.disabled = true);

    if(correct){
      btn.classList.add("correct");
      state.streak++;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.correctCount++;
      const base = 100 * state.difficulty.mult;
      const timeBonus = state.timeLeft * 4;
      const streakBonus = state.streak >= 3 ? Math.min(state.streak*20, 120) : 0;
      state.score += Math.round(base + timeBonus + streakBonus);
    } else {
      btn.classList.add("wrong");
      opts[q.a].classList.add("correct");
      state.streak = 0;
    }

    $("scoreVal").textContent = state.score;
    $("streakVal").textContent = state.streak;

    showStamp(correct);
    revealNext();
  }

  function showStamp(correct){
    const overlay = $("sealOverlay");
    const stamp = document.createElement("div");
    stamp.className = "stamp " + (correct ? "good" : "bad");
    stamp.textContent = correct ? "✓" : "✕";
    overlay.innerHTML = "";
    overlay.appendChild(stamp);
    setTimeout(()=>{ overlay.innerHTML = ""; }, 900);
  }

  function revealNext(){
    const nextBtn = $("nextBtn");
    nextBtn.classList.add("show");
    nextBtn.onclick = ()=>{
      state.idx++;
      if(state.idx >= state.questions.length){
        finishQuiz();
      } else {
        loadQuestion();
      }
    };
  }

  function finishQuiz(){
    clearInterval(state.timerId);
    $("progressFill").style.width = "100%";
    const total = state.questions.length;
    const accuracy = Math.round((state.correctCount/total)*100);

    let grade, sub, medal;
    if(accuracy >= 90){ grade="Master Archivist"; sub="\"A trial met with rare and total mastery.\""; medal="👑"; }
    else if(accuracy >= 75){ grade="Senior Scholar"; sub="\"Having answered with genuine distinction.\""; medal="🏅"; }
    else if(accuracy >= 50){ grade="Apprentice Scribe"; sub="\"A worthy attempt — the archive awaits your return.\""; medal="📖"; }
    else{ grade="Novice Initiate"; sub="\"Every scholar begins as a novice. Try again.\""; medal="🕯️"; }

    $("medalIcon").textContent = medal;
    $("gradeName").textContent = grade;
    $("gradeSub").textContent = sub;
    $("finalScore").textContent = state.score;
    $("finalAccuracy").textContent = accuracy + "%";
    $("finalStreak").textContent = state.bestStreak;

    $("nameInput").value = "";
    renderHall();
    switchScreen("screen-result");
  }

  /* ---------------- Hall of Fame (persisted) ---------------- */
  function loadHall(){
    try{
      const raw = localStorage.getItem("archivistTrialHall");
      return raw ? JSON.parse(raw) : [];
    }catch(e){ return []; }
  }
  function saveHall(list){
    try{ localStorage.setItem("archivistTrialHall", JSON.stringify(list)); }catch(e){ /* ignore */ }
  }

  function renderHall(){
    const list = loadHall().sort((a,b)=>b.score-a.score).slice(0,5);
    const ol = $("hallList");
    ol.innerHTML = "";
    if(list.length === 0){
      ol.innerHTML = `<div class="empty">No name yet graces the archive. Be the first.</div>`;
      return;
    }
    list.forEach(entry=>{
      const li = document.createElement("li");
      li.innerHTML = `<span class="name">${escapeHtml(entry.name)}</span><span class="meta">${entry.chamber}</span><span class="pts">${entry.score}</span>`;
      ol.appendChild(li);
    });
  }

  function escapeHtml(str){
    const d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }

  $("saveBtn").addEventListener("click", ()=>{
    const name = $("nameInput").value.trim();
    if(!name) { $("nameInput").focus(); return; }
    const list = loadHall();
    list.push({name, score:state.score, chamber:state.chamber, date:Date.now()});
    saveHall(list);
    renderHall();
    $("saveBtn").disabled = true;
    $("saveBtn").textContent = "Sealed ✓";
  });

  $("retryBtn").addEventListener("click", ()=>{
    $("saveBtn").disabled = false;
    $("saveBtn").textContent = "Seal it In";
    startQuiz();
  });

  $("homeBtn").addEventListener("click", ()=>{
    $("saveBtn").disabled = false;
    $("saveBtn").textContent = "Seal it In";
    document.querySelectorAll(".chamber-card").forEach(x=>x.classList.remove("selected"));
    document.querySelectorAll(".diff-btn").forEach(x=>x.classList.remove("selected"));
    state.chamber = null;
    state.difficulty = null;
    checkReady();
    switchScreen("screen-start");
  });

})();