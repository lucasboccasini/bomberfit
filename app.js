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
const profileStorageKey = 'bomberfit-athlete-profile';
const levelNames = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const sportNames = { basketball: 'Basketball', baseball: 'Baseball', 'cross-country': 'Cross country', 'field-hockey': 'Field hockey', football: 'Football', golf: 'Golf', gymnastics: 'Gymnastics', lacrosse: 'Lacrosse', rowing: 'Rowing', soccer: 'Soccer', softball: 'Softball', swimming: 'Swimming & diving', tennis: 'Tennis', 'track-field': 'Track & field', volleyball: 'Volleyball', wrestling: 'Wrestling', general: 'General athletic performance' };

function readProfile() {
  try {
    const profile = JSON.parse(localStorage.getItem(profileStorageKey));
    if (profile && typeof profile.name === 'string' && profile.name.trim() && sportNames[profile.sport] && levelNames[profile.level]) {
      return { ...profile, name: profile.name.trim(), friends: Array.isArray(profile.friends) ? profile.friends.filter(friend => typeof friend === 'string') : [] };
    }
  } catch { /* Keep guest mode available when local storage is unavailable. */ }
  return null;
}

let savedProfile = readProfile();

function updateProfileUI() {
  const name = savedProfile?.name || 'Guest athlete';
  const initials = savedProfile?.name.trim().charAt(0).toUpperCase() || 'G';
  document.querySelector('#sidebar-avatar').textContent = initials;
  document.querySelector('#sidebar-profile-name').textContent = name;
  document.querySelector('#sidebar-profile-summary').textContent = savedProfile ? `${sportNames[savedProfile.sport]} · ${levelNames[savedProfile.level]}` : 'Create your profile';
  document.querySelector('#top-avatar').textContent = initials;
  document.querySelector('#top-profile-label').textContent = savedProfile ? name : 'Create profile';
}

updateProfileUI();

function applyProfileToBuilder() {
  if (!savedProfile) return;
  const sport = document.querySelector('#builder-form select[name="sport"]');
  const level = document.querySelector(`#builder-form input[name="level"][value="${savedProfile.level}"]`);
  if (sport) sport.value = savedProfile.sport;
  if (level) level.checked = true;
}

function showPage() {
  const onBuilder = location.hash === '#builder';
  const onCampusGym = location.hash === '#gym';
  if (onBuilder) applyProfileToBuilder();
  dashboard.hidden = onBuilder;
  builder.hidden = !onBuilder;
  breadcrumbPage.textContent = onBuilder ? 'BUILD WORKOUT' : onCampusGym ? 'CAMPUS GYM' : 'OVERVIEW';
  document.title = onBuilder ? 'Build your workout — BomberFit | Ithaca Bombers' : onCampusGym ? 'Campus gym — BomberFit | Ithaca Bombers' : 'BomberFit — Ithaca Bombers workout builder';
  document.querySelectorAll('.nav-item').forEach(link => {
    const activeHash = onBuilder ? '#builder' : onCampusGym ? '#gym' : '#home';
    link.classList.toggle('active', link.getAttribute('href') === activeHash);
  });
  if (onCampusGym) document.querySelector('#gym').scrollIntoView({ behavior: 'smooth', block: 'start' });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', showPage);
showPage();

const styleNames = {
  bodybuilding: 'Bodybuilding',
  recreational: 'Recreational',
  crossfit: 'CrossFit style',
  powerlifting: 'Powerlifting'
};
const targetNames = { all: 'All-around', speed: 'Speed', power: 'Power', explosiveness: 'Explosiveness', agility: 'Agility' };
const spotNames = { strength: 'Fitness Center · strength floor', mondo: 'Fitness Center · Mondo Floor Gym', wood: 'Fitness Center · Wood Floor Gym', track: 'Athletics & Events Center · track', field: 'Campus field / open space' };
const dailyQuotes = [
  'Show up with a plan. Leave a little stronger.',
  'Progress is built one focused rep at a time.',
  'Strong habits outlast strong moods.',
  'Train the effort you can repeat.',
  'Good form is progress you can trust.',
  'Small wins stack into big lifts.',
  'The next rep is a fresh chance to improve.',
  'Consistency is a performance skill.',
  'Move well. Then move more.',
  'Train with purpose; recover with patience.',
  'Your pace is part of your progress.',
  'Strong today starts with showing up.',
  'Every session is practice for your next gear.',
  'Compete with yesterday’s effort, not someone else’s.'
];

function renderDailyQuote() {
  const today = localDateKey();
  const dateNumber = Number(today.replace(/-/g, ''));
  const quote = dailyQuotes[dateNumber % dailyQuotes.length];
  document.querySelector('#daily-quote-text').textContent = quote;
}
const focusNames = { full: 'Full body', upper: 'Upper body', lower: 'Lower body', push: 'Push', pull: 'Pull', legs: 'Legs' };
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
  const minutes = Number(duration);
  const count = minutes <= 30 ? 4 : minutes <= 45 ? 5 : minutes <= 75 ? 6 : 7;
  const volumeSets = Math.min(levelConfig.sets + (minutes >= 90 ? 1 : 0), 4);
  const mainLiftSets = Math.min(volumeSets + (minutes >= 120 ? 1 : 0), 5);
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
    const powerReps = level === 'beginner' ? '5 reps' : level === 'intermediate' ? '4–5 reps' : '3–4 reps';
    const muscleReps = level === 'beginner' ? '8 reps' : '8–10 reps';
    const drillSets = Math.min((level === 'beginner' ? 2 : 3) + (minutes >= 90 ? 1 : 0), 4);
    const detail = name.toLowerCase().includes('jump') || name.toLowerCase().includes('acceleration') || name.toLowerCase().includes('sprint') || name.toLowerCase().includes('shuttle') || type.toLowerCase().includes('power') || type.toLowerCase().includes('drill') || type.toLowerCase().includes('deceleration')
      ? `${drillSets} sets × 3–5 quality reps · full recovery`
      : style === 'powerlifting'
        ? (index === 0 ? `${mainLiftSets} sets × ${powerReps} · 2 min rest` : `${volumeSets} sets × 6–8 reps · controlled`)
        : style === 'bodybuilding'
          ? `${volumeSets} sets × ${muscleReps} · ${levelConfig.rest}`
          : style === 'crossfit'
            ? `${Math.min((level === 'beginner' ? 2 : 3) + (minutes >= 90 ? 1 : 0), 4)} rounds × 6–8 smooth reps`
            : `${volumeSets} sets × ${index === 0 ? '6–8' : '8–10'} reps · ${levelConfig.rest}`;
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
  const hours = Math.floor(Number(duration) / 60);
  const remainder = Number(duration) % 60;
  const durationLabel = hours ? `${hours} hr${remainder ? ` ${remainder} min` : ''} session` : `${duration} min session`;
  const warmup = `Start with 5–8 minutes of easy movement. Add dynamic hip, ankle, and shoulder prep, then rehearse the first lift with light loads. For ${sportNames[sport]}, include a few gradual build-up movements before the working sets.`;
  const cue = `${targetCoaching[target]} For ${sportNames[sport]}, emphasize ${sportEmphasis[sport]}.`;

  result.innerHTML = `
    <div class="result-head"><div><div class="eyebrow muted">YOUR BOMBERFIT SESSION</div><h2>${sportNames[sport]} · ${built.sessionTitle}</h2><p>${built.sessionSubtitle}</p></div><span class="result-level">${levelNames[level].toUpperCase()}</span></div>
    <div class="result-meta"><span>◷ <strong>${durationLabel}</strong></span><span>◎ <strong>${focusNames[focus]}</strong></span><span>⌖ <strong>${spotNames[spot]}</strong></span></div>
    <div class="result-warmup"><strong>Warm up</strong><br>${warmup}</div>
    <div class="exercise-list">${built.rows.map((row, index) => `<div class="exercise-row"><span class="exercise-index">${String(index + 1).padStart(2, '0')}</span><div><div class="exercise-name">${row.name}</div><div class="exercise-detail">${row.detail}</div></div><span class="exercise-tag">${row.type}</span></div>`).join('')}</div>
    <div class="result-cue"><strong>Coaching tip</strong><br>${cue}</div>
    <div class="result-actions"><button type="button" id="complete-workout" class="complete-workout">✓ Complete workout</button><button type="button" id="regenerate-workout">↻ New plan</button><button type="button" id="copy-workout">▣ Copy</button></div>
    <p class="result-feedback" id="result-feedback" aria-live="polite"></p>`;

  document.querySelector('#complete-workout').addEventListener('click', () => markWorkoutComplete());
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

const profileDialog = document.querySelector('#profile-dialog');
const profileForm = document.querySelector('#profile-form');

function openProfileDialog() {
  document.querySelector('#profile-name').value = savedProfile?.name || '';
  document.querySelector('#profile-sport').value = savedProfile?.sport || 'basketball';
  document.querySelector('#profile-level').value = savedProfile?.level || 'beginner';
  profileDialog.showModal();
}

document.querySelectorAll('[data-open-profile]').forEach(button => button.addEventListener('click', openProfileDialog));
document.querySelectorAll('[data-close-profile]').forEach(button => button.addEventListener('click', () => profileDialog.close()));
profileDialog.addEventListener('click', event => {
  if (event.target === profileDialog) profileDialog.close();
});
profileForm.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(profileForm);
  const nextProfile = {
    name: String(fields.get('name') || '').trim(),
    sport: String(fields.get('sport')),
    level: String(fields.get('level')),
    friends: savedProfile?.friends || []
  };
  if (!nextProfile.name) return;
  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(nextProfile));
    savedProfile = nextProfile;
    updateProfileUI();
    applyProfileToBuilder();
    renderCommunity();
    profileDialog.close();
    showToast(`Profile saved for ${nextProfile.name}.`);
  } catch {
    showToast('This browser could not save your profile. You can still build as a guest.');
  }
});

const workoutLogKey = 'bomberfit-workout-dates';
const friendForm = document.querySelector('#friend-form');

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readWorkoutDates() {
  try {
    const dates = JSON.parse(localStorage.getItem(workoutLogKey) || '[]');
    return Array.isArray(dates) ? [...new Set(dates.filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date)))].sort() : [];
  } catch { return []; }
}

function getCurrentStreak(dates = readWorkoutDates()) {
  const completed = new Set(dates);
  const cursor = new Date();
  if (!completed.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (completed.has(localDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function renderCommunity() {
  const dates = readWorkoutDates();
  const today = localDateKey();
  const streak = getCurrentStreak(dates);
  document.querySelector('#streak-count').textContent = String(streak);
  document.querySelector('#streak-days-label').textContent = streak === 1 ? 'day' : 'days';
  document.querySelector('#streak-message').textContent = dates.includes(today)
    ? 'Today is in the books. Come back tomorrow to keep it rolling.'
    : streak ? 'Your streak is alive. Log today’s lift to keep it going.' : 'Complete a workout to start your streak. One check-in per day.';
  const dots = document.querySelector('#streak-dots');
  dots.replaceChildren();
  for (let offset = 6; offset >= 0; offset -= 1) {
    const day = new Date();
    day.setDate(day.getDate() - offset);
    const key = localDateKey(day);
    const dot = document.createElement('span');
    dot.className = `streak-dot${dates.includes(key) ? ' is-active' : ''}${key === today ? ' is-today' : ''}`;
    dot.setAttribute('aria-label', `${key}${dates.includes(key) ? ', workout logged' : ', no workout logged'}`);
    dots.append(dot);
  }

  const friends = Array.isArray(savedProfile?.friends) ? savedProfile.friends : [];
  const friendList = document.querySelector('#friend-list');
  friendList.replaceChildren();
  friends.forEach((friend, index) => {
    const item = document.createElement('li');
    const name = document.createElement('span');
    name.textContent = friend;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'friend-remove';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${friend} from your training circle`);
    remove.addEventListener('click', () => {
      savedProfile.friends = savedProfile.friends.filter((_, friendIndex) => friendIndex !== index);
      localStorage.setItem(profileStorageKey, JSON.stringify(savedProfile));
      renderCommunity();
    });
    item.append(name, remove);
    friendList.append(item);
  });
  if (!friends.length) {
    const empty = document.createElement('li');
    empty.className = 'friend-empty';
    empty.textContent = 'Your circle is ready when you are.';
    friendList.append(empty);
  }
  const friendInput = document.querySelector('#friend-name');
  const friendButton = document.querySelector('#friend-add-button');
  const friendNote = document.querySelector('#friend-note');
  friendInput.disabled = !savedProfile;
  friendButton.disabled = !savedProfile;
  friendNote.textContent = savedProfile
    ? 'Friend names are saved on this device. They won’t receive an invite.'
    : 'Create your profile to start a training circle. Names stay on this device; no invites are sent.';
}

function markWorkoutComplete() {
  const dates = readWorkoutDates();
  const today = localDateKey();
  const feedback = document.querySelector('#result-feedback');
  const button = document.querySelector('#complete-workout');
  if (dates.includes(today)) {
    feedback.textContent = 'You have already logged today. Your streak is safe.';
    button.disabled = true;
    return;
  }
  try {
    dates.push(today);
    localStorage.setItem(workoutLogKey, JSON.stringify(dates));
    renderCommunity();
    const streak = getCurrentStreak(dates);
    feedback.textContent = `Workout logged. Your lifting streak is now ${streak} ${streak === 1 ? 'day' : 'days'}.`;
    button.disabled = true;
    button.textContent = '✓ Logged today';
  } catch {
    feedback.textContent = 'This browser could not save your check-in.';
  }
}

friendForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!savedProfile) {
    showToast('Create a profile before adding training friends.');
    return;
  }
  const input = document.querySelector('#friend-name');
  const name = input.value.trim();
  if (!name) return;
  const friends = Array.isArray(savedProfile.friends) ? savedProfile.friends : [];
  if (friends.some(friend => friend.toLowerCase() === name.toLowerCase())) {
    showToast(`${name} is already in your training circle.`);
    return;
  }
  try {
    savedProfile.friends = [...friends, name];
    localStorage.setItem(profileStorageKey, JSON.stringify(savedProfile));
    input.value = '';
    renderCommunity();
  } catch {
    showToast('This browser could not save your friend list.');
  }
});

renderDailyQuote();
renderCommunity();

document.querySelectorAll('[data-target]').forEach(card => {
  card.addEventListener('click', () => {
    const option = document.querySelector(`input[name="target"][value="${card.dataset.target}"]`);
    if (option) option.checked = true;
  });
});
