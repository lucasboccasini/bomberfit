const toast = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

const dashboard = document.querySelector('#dashboard-view');
const builder = document.querySelector('#builder-view');
const breadcrumbPage = document.querySelector('#breadcrumb-page');

function showPage() {
  const onBuilder = location.hash === '#builder';
  dashboard.hidden = onBuilder;
  builder.hidden = !onBuilder;
  breadcrumbPage.textContent = onBuilder ? 'BUILD WORKOUT' : 'OVERVIEW';
  document.title = onBuilder ? 'Build your workout — BomberFit | Ithaca Bombers' : 'BomberFit — Ithaca Bombers workout builder';
  document.querySelectorAll('.nav-item').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === (onBuilder ? '#builder' : '#home'));
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', showPage);
showPage();

const styleNames = {
  bodybuilding: 'Bodybuilding',
  recreational: 'Recreational',
  crossfit: 'CrossFit style',
  powerlifting: 'Powerlifting'
};
const levelNames = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const focusNames = { full: 'Full body', upper: 'Upper body', lower: 'Lower body', push: 'Push', pull: 'Pull', legs: 'Legs' };
const sportNames = { basketball: 'Basketball', baseball: 'Baseball', 'cross-country': 'Cross country', 'field-hockey': 'Field hockey', football: 'Football', golf: 'Golf', gymnastics: 'Gymnastics', lacrosse: 'Lacrosse', rowing: 'Rowing', soccer: 'Soccer', softball: 'Softball', swimming: 'Swimming & diving', tennis: 'Tennis', 'track-field': 'Track & field', volleyball: 'Volleyball', wrestling: 'Wrestling', general: 'General athletic performance' };
const targetNames = { all: 'All-around', speed: 'Speed', power: 'Power', explosiveness: 'Explosiveness', agility: 'Agility' };
const spotNames = { strength: 'Fitness Center · strength floor', mondo: 'Fitness Center · Mondo Floor Gym', wood: 'Fitness Center · Wood Floor Gym', track: 'Athletics & Events Center · track', field: 'Campus field / open space' };
const targetExercises = {
  speed: [['Trap-bar deadlift', 'Strength'], ['Rear-foot elevated split squat', 'Single-leg strength'], ['Sled push', 'Acceleration'], ['Standing calf raise', 'Lower-leg strength'], ['10 m accelerations', 'Sprint drill']],
  power: [['Trap-bar deadlift', 'Strength'], ['Barbell front squat', 'Strength'], ['Medicine-ball rotational throw', 'Rotational power'], ['Dumbbell bench press', 'Upper-body power'], ['Farmer carry', 'Trunk strength']],
  explosiveness: [['Box jump', 'Jump training'], ['Medicine-ball chest pass', 'Upper-body power'], ['Kettlebell swing', 'Hip power'], ['Lateral bound and stick', 'Lateral power'], ['Plyometric push-up', 'Upper-body power']],
  agility: [['Lateral lunge', 'Change of direction'], ['Single-leg Romanian deadlift', 'Balance & strength'], ['Lateral bound and stick', 'Deceleration'], ['Split squat', 'Single-leg strength'], ['Shuttle footwork drill', 'Movement drill']],
  all: [['Goblet squat', 'Strength'], ['Dumbbell Romanian deadlift', 'Strength'], ['Box jump', 'Explosiveness'], ['Lateral lunge', 'Agility'], ['10 m accelerations', 'Speed']]
};
const sportEmphasis = {
  basketball: 'jump takeoffs, deceleration, and repeat efforts', baseball: 'rotational power, hip drive, and shoulder balance', 'cross-country': 'single-leg strength, stiffness, and durable hips', 'field-hockey': 'low-position strength, acceleration, and lateral control', football: 'first-step drive, bracing, and total-body force', golf: 'rotational control, hip mobility, and trunk strength', gymnastics: 'landing mechanics, shoulder control, and body tension', lacrosse: 'change of direction, repeated acceleration, and trunk control', rowing: 'hip drive, posterior-chain strength, and trunk endurance', soccer: 'acceleration, single-leg strength, and cutting control', softball: 'rotational power, hip drive, and shoulder balance', swimming: 'shoulder stability, lat strength, and streamlined trunk control', tennis: 'lateral push-off, rotation, and deceleration', 'track-field': 'event-ready force, elastic contacts, and sprint mechanics', volleyball: 'jump power, landing control, and shoulder stability', wrestling: 'full-body strength, hip drive, and strong positions', general: 'balanced strength, crisp movement, and athletic control'
};
const sportAccessories = {
  basketball: ['Single-leg calf raise', 'Hamstring bridge walkout'], baseball: ['Half-kneeling cable chop', 'Band external rotation'], 'cross-country': ['Step-up', 'Soleus calf raise'], 'field-hockey': ['Lateral step-down', 'Half-kneeling cable chop'], football: ['Suitcase carry', 'Hamstring bridge walkout'], golf: ['Half-kneeling cable chop', 'Single-leg hip hinge'], gymnastics: ['Hollow-body hold', 'Scapular push-up'], lacrosse: ['Lateral step-down', 'Half-kneeling cable chop'], rowing: ['Chest-supported row', 'Pallof press'], soccer: ['Step-up', 'Single-leg calf raise'], softball: ['Half-kneeling cable chop', 'Band external rotation'], swimming: ['Chest-supported row', 'Scapular push-up'], tennis: ['Lateral step-down', 'Half-kneeling cable chop'], 'track-field': ['Step-up', 'Hamstring bridge walkout'], volleyball: ['Single-leg calf raise', 'Scapular push-up'], wrestling: ['Suitcase carry', 'Bear crawl'], general: ['Step-up', 'Pallof press']
};
const targetCoaching = {
  speed: 'Intent is fast, but every rep stays controlled. Rest enough between efforts to keep sprint mechanics sharp.', power: 'Move each rep with intent while keeping the load smooth. Leave 2–3 good reps in reserve; no max attempts.', explosiveness: 'Reset between jumps and throws. Land quietly, stick the position, and stop when pop or landing control drops.', agility: 'Own the stop before you accelerate again. Keep the knee tracking over the foot and use a range you can control.', all: 'Keep strength work smooth, then make every jump and sprint rep crisp. Quality comes before fatigue.'
};
const movementLibrary = {
  bodybuilding: {
    full: [
      ['Goblet squat', 'Quads & glutes'], ['Dumbbell bench press', 'Chest'], ['Seated cable row', 'Back'], ['Dumbbell Romanian deadlift', 'Hamstrings'], ['Lateral raise', 'Shoulders'], ['Dead bug', 'Core'],
      ['Leg press', 'Quads & glutes'], ['Lat pulldown', 'Back'], ['Incline dumbbell press', 'Chest'], ['Leg curl', 'Hamstrings']
    ],
    upper: [['Dumbbell bench press', 'Chest'], ['Seated cable row', 'Back'], ['Lat pulldown', 'Back'], ['Lateral raise', 'Shoulders'], ['Dumbbell curl', 'Biceps'], ['Cable triceps pressdown', 'Triceps'], ['Incline dumbbell press', 'Chest'], ['Face pull', 'Shoulders']],
    lower: [['Goblet squat', 'Quads & glutes'], ['Dumbbell Romanian deadlift', 'Hamstrings'], ['Leg press', 'Quads & glutes'], ['Leg curl', 'Hamstrings'], ['Calf raise', 'Calves'], ['Glute bridge', 'Glutes']],
    push: [['Dumbbell bench press', 'Chest'], ['Incline dumbbell press', 'Chest'], ['Seated shoulder press', 'Shoulders'], ['Lateral raise', 'Shoulders'], ['Cable triceps pressdown', 'Triceps']],
    pull: [['Lat pulldown', 'Back'], ['Seated cable row', 'Back'], ['Face pull', 'Rear shoulders'], ['Dumbbell Romanian deadlift', 'Hamstrings'], ['Dumbbell curl', 'Biceps']],
    legs: [['Goblet squat', 'Quads & glutes'], ['Dumbbell Romanian deadlift', 'Hamstrings'], ['Leg press', 'Quads & glutes'], ['Leg curl', 'Hamstrings'], ['Calf raise', 'Calves'], ['Glute bridge', 'Glutes']]
  },
  recreational: {
    full: [['Goblet squat', 'Squat pattern'], ['Dumbbell bench press', 'Push'], ['Seated cable row', 'Pull'], ['Dumbbell Romanian deadlift', 'Hinge pattern'], ['Farmer carry', 'Carry'], ['Dead bug', 'Core'], ['Step-up', 'Single-leg strength']],
    upper: [['Dumbbell bench press', 'Push'], ['Seated cable row', 'Pull'], ['Lat pulldown', 'Back'], ['Seated shoulder press', 'Shoulders'], ['Dead bug', 'Core']],
    lower: [['Goblet squat', 'Squat pattern'], ['Dumbbell Romanian deadlift', 'Hinge pattern'], ['Step-up', 'Single-leg strength'], ['Glute bridge', 'Glutes'], ['Calf raise', 'Calves']],
    push: [['Dumbbell bench press', 'Push'], ['Seated shoulder press', 'Shoulders'], ['Incline push-up', 'Push'], ['Lateral raise', 'Shoulders'], ['Dead bug', 'Core']],
    pull: [['Seated cable row', 'Pull'], ['Lat pulldown', 'Back'], ['Dumbbell Romanian deadlift', 'Hinge pattern'], ['Farmer carry', 'Carry'], ['Bird dog', 'Core']],
    legs: [['Goblet squat', 'Squat pattern'], ['Dumbbell Romanian deadlift', 'Hinge pattern'], ['Step-up', 'Single-leg strength'], ['Glute bridge', 'Glutes'], ['Calf raise', 'Calves']]
  },
  crossfit: {
    full: [['Air squat', 'Lower body'], ['Incline push-up', 'Upper body'], ['Dumbbell deadlift', 'Hinge'], ['Low-impact cardio', 'Conditioning'], ['Step-up', 'Lower body'], ['Ring row or cable row', 'Upper body']],
    upper: [['Incline push-up', 'Upper body'], ['Ring row or cable row', 'Upper body'], ['Dumbbell strict press', 'Shoulders'], ['Low-impact cardio', 'Conditioning']],
    lower: [['Air squat', 'Lower body'], ['Dumbbell deadlift', 'Hinge'], ['Step-up', 'Lower body'], ['Low-impact cardio', 'Conditioning']],
    push: [['Incline push-up', 'Push'], ['Dumbbell strict press', 'Shoulders'], ['Air squat', 'Lower body'], ['Low-impact cardio', 'Conditioning']],
    pull: [['Ring row or cable row', 'Pull'], ['Dumbbell deadlift', 'Hinge'], ['Step-up', 'Lower body'], ['Low-impact cardio', 'Conditioning']],
    legs: [['Air squat', 'Lower body'], ['Dumbbell deadlift', 'Hinge'], ['Step-up', 'Lower body'], ['Low-impact cardio', 'Conditioning']]
  },
  powerlifting: {
    squat: [['Barbell back squat', 'Competition lift'], ['Paused squat', 'Squat variation'], ['Leg press', 'Accessory'], ['Plank', 'Core']],
    bench: [['Barbell bench press', 'Competition lift'], ['Close-grip bench press', 'Bench variation'], ['Seated cable row', 'Upper-back accessory'], ['Triceps pressdown', 'Accessory']],
    deadlift: [['Barbell deadlift', 'Competition lift'], ['Paused deadlift', 'Deadlift variation'], ['Lat pulldown', 'Back accessory'], ['Bird dog', 'Core']]
  }
};

const equipmentSwaps = {
  dumbbells: {
    'Seated cable row': 'Chest-supported dumbbell row', 'Lat pulldown': 'Dumbbell pullover', 'Cable triceps pressdown': 'Dumbbell triceps extension',
    'Leg press': 'Dumbbell split squat', 'Leg curl': 'Dumbbell Romanian deadlift', 'Face pull': 'Bent-over reverse fly', 'Farmer carry': 'Dumbbell farmer carry',
    'Ring row or cable row': 'Dumbbell row', 'Low-impact cardio': 'March in place', 'Barbell back squat': 'Dumbbell goblet squat', 'Paused squat': 'Dumbbell split squat',
    'Barbell bench press': 'Dumbbell floor press', 'Close-grip bench press': 'Close-grip dumbbell press', 'Barbell deadlift': 'Dumbbell Romanian deadlift', 'Paused deadlift': 'Dumbbell deadlift'
  },
  bodyweight: {
    'Goblet squat': 'Tempo bodyweight squat', 'Dumbbell bench press': 'Incline push-up', 'Seated cable row': 'Backpack row (if available)', 'Dumbbell Romanian deadlift': 'Single-leg hip hinge (bodyweight)',
    'Lateral raise': 'Prone Y raise', 'Dead bug': 'Dead bug', 'Leg press': 'Split squat', 'Lat pulldown': 'Prone W raise', 'Incline dumbbell press': 'Incline push-up', 'Leg curl': 'Glute bridge walkout',
    'Dumbbell curl': 'Self-resisted curl', 'Cable triceps pressdown': 'Close-grip incline push-up', 'Face pull': 'Prone W raise', 'Calf raise': 'Calf raise', 'Glute bridge': 'Glute bridge',
    'Seated shoulder press': 'Pike push-up (or incline push-up)', 'Farmer carry': 'March in place', 'Step-up': 'Reverse lunge', 'Incline push-up': 'Incline push-up',
    'Dumbbell deadlift': 'Hip hinge (bodyweight)', 'Low-impact cardio': 'March in place', 'Dumbbell strict press': 'Pike push-up (or incline push-up)', 'Air squat': 'Air squat',
    'Ring row or cable row': 'Prone W raise', 'Backpack row (if available)': 'Prone W raise', 'Barbell back squat': 'Tempo bodyweight squat', 'Paused squat': 'Split squat', 'Barbell bench press': 'Push-up (incline as needed)',
    'Close-grip bench press': 'Close-grip incline push-up', 'Barbell deadlift': 'Hip hinge (bodyweight)', 'Paused deadlift': 'Single-leg hip hinge (bodyweight)', 'Triceps pressdown': 'Close-grip incline push-up'
  }
};

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function focusForPowerlifting(focus) {
  if (focus === 'upper' || focus === 'push') return 'bench';
  if (focus === 'pull') return 'deadlift';
  return 'squat';
}

function buildExercises(style, level, focus, equipment, duration, sport, target, spot) {
  const levelConfig = {
    beginner: { sets: 2, reps: '8–10 reps', rest: '90 sec rest', crossfit: 3, effort: 'easy to moderate effort' },
    intermediate: { sets: 3, reps: '8–12 reps', rest: '60–90 sec rest', crossfit: 4, effort: 'moderate effort' },
    advanced: { sets: 3, reps: '8–12 reps', rest: '60–120 sec rest', crossfit: 5, effort: 'challenging, controlled effort' }
  }[level];
  const count = duration === '30' ? 4 : duration === '60' ? 6 : 5;
  let options = targetExercises[target] || targetExercises.all;
  const sportMoves = (sportAccessories[sport] || sportAccessories.general).map(name => [name, 'Sport support']);
  options = [...options, ...sportMoves];
  if (spot === 'track' || spot === 'field') {
    options = options.map(([name, type]) => [name === 'Sled push' ? '10 m accelerations' : name, type]);
  } else if (spot === 'wood' || spot === 'mondo') {
    options = options.map(([name, type]) => [name === '10 m accelerations' ? 'Lateral shuffle and stick' : name, type]);
  }
  const targetSwaps = {
    dumbbells: { 'Trap-bar deadlift': 'Dumbbell Romanian deadlift', 'Sled push': 'Dumbbell farmer carry', 'Barbell front squat': 'Dumbbell goblet squat', 'Medicine-ball rotational throw': 'Dumbbell rotational lift', 'Medicine-ball chest pass': 'Dumbbell push press', 'Box jump': 'Squat jump to a low target', 'Kettlebell swing': 'Dumbbell Romanian deadlift' },
    bodyweight: { 'Trap-bar deadlift': 'Single-leg hip hinge', 'Rear-foot elevated split squat': 'Split squat', 'Sled push': 'Wall drive march', 'Barbell front squat': 'Tempo bodyweight squat', 'Medicine-ball rotational throw': 'Standing rotational reach', 'Dumbbell bench press': 'Incline push-up', 'Farmer carry': 'March in place', 'Box jump': 'Low pogo jump', 'Medicine-ball chest pass': 'Explosive incline push-up', 'Kettlebell swing': 'Hip hinge snap', 'Plyometric push-up': 'Knee push-up with quick press', 'Shuttle footwork drill': 'Lateral shuffle and stick', '10 m accelerations': 'Fast march into 3-step burst' }
  };
  const mapping = targetSwaps[equipment] || {};
  options = options.map(([name, type]) => [mapping[name] || equipmentSwaps[equipment]?.[name] || name, type]);
  const uniqueOptions = [...new Map(options.map(item => [item[0], item])).values()];
  const chosen = uniqueOptions.slice(0, Math.min(count, uniqueOptions.length));
  const rows = chosen.map(([name, type], index) => {
    const powerDose = level === 'beginner' ? '2 sets × 5 reps' : level === 'intermediate' ? '3 sets × 4–5 reps' : '3 sets × 3–4 reps';
    const muscleDose = level === 'beginner' ? '2 sets × 8 reps' : level === 'intermediate' ? '3 sets × 8–10 reps' : '3 sets × 8–10 reps';
    const detail = name.toLowerCase().includes('jump') || name.toLowerCase().includes('acceleration') || name.toLowerCase().includes('sprint') || name.toLowerCase().includes('shuttle') || type.toLowerCase().includes('power') || type.toLowerCase().includes('drill') || type.toLowerCase().includes('deceleration')
      ? `${level === 'beginner' ? '2' : '3'} sets × 3–5 quality reps · full recovery`
      : style === 'powerlifting'
        ? (index === 0 ? powerDose + ' · 2 min rest' : '2 sets × 6–8 reps · controlled')
        : style === 'bodybuilding'
          ? `${muscleDose} · ${levelConfig.rest}`
          : style === 'crossfit'
            ? `${level === 'beginner' ? '2' : '3'} rounds × 6–8 smooth reps`
            : `${levelConfig.sets} sets × ${index === 0 ? '6–8' : '8–10'} reps · ${levelConfig.rest}`;
    return { name, type, detail };
  });
  const placeNote = spot === 'track' || spot === 'field' ? 'Track / field emphasis' : spot === 'mondo' || spot === 'wood' ? 'Open-space movement emphasis' : 'Strength-floor emphasis';
  const sessionSubtitle = `${sportNames[sport]} · ${targetNames[target]} · ${placeNote}`;
  return { rows, sessionTitle: `${targetNames[target]} session`, sessionSubtitle, levelConfig, liftStyle: false };
}

function makeResult(data) {
  const { level, style, focus, equipment, duration, sport, target, spot } = data;
  const built = buildExercises(style, level, focus, equipment, duration, sport, target, spot);
  const result = document.querySelector('#workout-result');
  const placeholder = document.querySelector('.result-placeholder');
  placeholder.hidden = true;
  result.hidden = false;
  const durationLabel = `${duration} min session`;
  const warmup = `Start with 5–8 minutes of easy movement. Add dynamic hip, ankle, and shoulder prep, then rehearse the first lift with light loads. For ${sportNames[sport]}, include a few gradual build-up movements before the working sets.`;
  const cue = `${targetCoaching[target]} For ${sportNames[sport]}, emphasize ${sportEmphasis[sport]}.`;

  result.innerHTML = `
    <div class="result-head"><div><div class="eyebrow muted">YOUR BOMBERFIT SESSION</div><h2>${sportNames[sport]} · ${built.sessionTitle}</h2><p>${built.sessionSubtitle}</p></div><span class="result-level">${levelNames[level].toUpperCase()}</span></div>
    <div class="result-meta"><span>◷ <strong>${durationLabel}</strong></span><span>◎ <strong>${focusNames[focus]}</strong></span><span>⌖ <strong>${spotNames[spot]}</strong></span></div>
    <div class="result-warmup"><strong>Warm up</strong><br>${warmup}</div>
    <div class="exercise-list">${built.rows.map((row, index) => `<div class="exercise-row"><span class="exercise-index">${String(index + 1).padStart(2, '0')}</span><div><div class="exercise-name">${row.name}</div><div class="exercise-detail">${row.detail}</div></div><span class="exercise-tag">${row.type}</span></div>`).join('')}</div>
    <div class="result-cue"><strong>Coaching tip</strong><br>${cue}</div>
    <div class="result-actions"><button type="button" id="regenerate-workout">↻ Make another</button><button type="button" id="copy-workout">▣ Copy plan</button></div>
    <p class="result-feedback" id="result-feedback" aria-live="polite"></p>`;

  document.querySelector('#regenerate-workout').addEventListener('click', () => makeResult(data));
  document.querySelector('#copy-workout').addEventListener('click', () => copyPlan(built, data, warmup, cue));
}

async function copyPlan(built, data, warmup, cue) {
  const text = [
    `BomberFit · ${built.sessionTitle}`,
    `${sportNames[data.sport]} · ${targetNames[data.target]} · ${levelNames[data.level]} · ${focusNames[data.focus]} · ${data.duration} minutes · ${spotNames[data.spot]}`,
    '', 'Warm up: ' + warmup, '',
    ...built.rows.map((row, index) => `${index + 1}. ${row.name} — ${row.detail} (${row.type})`),
    '', cue
  ].join('\n');
  const feedback = document.querySelector('#result-feedback');
  try {
    await navigator.clipboard.writeText(text);
    feedback.textContent = 'Workout copied to your clipboard.';
  } catch {
    feedback.textContent = 'Clipboard access is unavailable here. Select and copy the plan from your browser.';
  }
}

const builderForm = document.querySelector('#builder-form');
builderForm.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(builderForm);
  const data = {
    level: formData.get('level'),
    style: formData.get('style'),
    focus: formData.get('focus'),
    equipment: formData.get('equipment'),
    duration: formData.get('duration'),
    sport: formData.get('sport'),
    target: formData.get('target'),
    spot: formData.get('spot')
  };
  makeResult(data);
  if (window.matchMedia('(max-width: 760px)').matches) {
    document.querySelector('#result-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

document.querySelectorAll('[data-target]').forEach(card => {
  card.addEventListener('click', () => {
    const option = document.querySelector(`input[name="target"][value="${card.dataset.target}"]`);
    if (option) option.checked = true;
  });
});
