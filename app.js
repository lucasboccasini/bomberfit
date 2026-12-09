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

function buildExercises(style, level, focus, equipment, duration) {
  const levelConfig = {
    beginner: { sets: 2, reps: '8–10 reps', rest: '90 sec rest', crossfit: 3, effort: 'easy to moderate effort' },
    intermediate: { sets: 3, reps: '8–12 reps', rest: '60–90 sec rest', crossfit: 4, effort: 'moderate effort' },
    advanced: { sets: 3, reps: '8–12 reps', rest: '60–120 sec rest', crossfit: 5, effort: 'challenging, controlled effort' }
  }[level];
  const count = duration === '30' ? 4 : duration === '60' ? 6 : 5;
  let sessionTitle = styleNames[style];
  let sessionSubtitle = focusNames[focus];
  let rows;

  if (style === 'powerlifting') {
    const lift = focusForPowerlifting(focus);
    const templates = movementLibrary.powerlifting[lift].map(([name, type]) => [equipmentSwaps[equipment]?.[name] || name, type]);
    const mainDose = level === 'beginner' ? '3 sets × 5 reps' : level === 'intermediate' ? '4 sets × 4 reps' : '4 sets × 3 reps';
    const accessoryDose = level === 'beginner' ? '2 × 8–10 reps' : level === 'intermediate' ? '3 × 8–10 reps' : '3 × 6–10 reps';
    rows = templates.slice(0, Math.min(count, 4)).map(([name, type], index) => ({ name, type, detail: index === 0 ? `${mainDose} · 2–3 min rest` : `${accessoryDose} · ${levelConfig.rest}` }));
    sessionTitle = `${styleNames[style]} · ${lift === 'squat' ? 'Squat day' : lift === 'bench' ? 'Bench day' : 'Deadlift day'}`;
    sessionSubtitle = equipment === 'full' ? 'Competition-lift pattern + accessories' : 'Strength-pattern session · adapted to selected equipment';
  } else {
    let options = movementLibrary[style][focus] || movementLibrary[style].full;
    if (equipment === 'dumbbells') {
      options = options.map(([name, type]) => [equipmentSwaps.dumbbells[name] || name, type]);
    } else if (equipment === 'bodyweight') {
      options = options.map(([name, type]) => [equipmentSwaps.bodyweight[name] || name, type]);
    }
    const chosen = shuffle(options).slice(0, Math.min(count, options.length));
    if (style === 'crossfit') {
      const conditioning = options.find(([, type]) => type === 'Conditioning');
      const strengthMoves = shuffle(options.filter(([, type]) => type !== 'Conditioning')).slice(0, 3);
      if (conditioning) {
        chosen.splice(0, chosen.length, ...strengthMoves, conditioning);
      }
      const reps = level === 'beginner' ? ['6–8 reps', '6–8 reps', '8 reps', '1 min easy pace'] : level === 'intermediate' ? ['8–10 reps', '8–10 reps', '10 reps', '1 min steady pace'] : ['10–12 reps', '10–12 reps', '12 reps', '1 min steady pace'];
      const format = level === 'beginner' ? '3 rounds · take breaks as needed' : level === 'intermediate' ? '10-minute AMRAP · steady pace' : '12-minute AMRAP · consistent pace';
      rows = chosen.slice(0, 4).map(([name, type], index) => ({ name, type, detail: reps[index % reps.length] }));
      sessionTitle = level === 'beginner' ? 'Quality rounds' : 'Timed circuit';
      sessionSubtitle = format;
    } else {
      rows = chosen.map(([name, type], index) => {
        const reps = type === 'Core' ? '8–10 per side' : index === 0 ? levelConfig.reps : '10–12 reps';
        return { name, type, detail: `${levelConfig.sets} sets × ${reps} · ${levelConfig.rest}` };
      });
    }
  }
  return { rows, sessionTitle, sessionSubtitle, levelConfig, liftStyle: style === 'powerlifting' && equipment !== 'full' };
}

function makeResult(data) {
  const { level, style, focus, equipment, duration } = data;
  const built = buildExercises(style, level, focus, equipment, duration);
  const result = document.querySelector('#workout-result');
  const placeholder = document.querySelector('.result-placeholder');
  placeholder.hidden = true;
  result.hidden = false;
  const durationLabel = `${duration} min session`;
  const warmup = 'Warm up for 5–8 minutes with easy movement, then do a few lighter practice reps of your first lift.';
  const cue = style === 'crossfit'
    ? `Keep the pace controlled. Scale reps or range of motion to stay comfortable; this is a sample ${built.sessionSubtitle.toLowerCase()}.`
    : style === 'powerlifting'
      ? 'Use a load you can move smoothly with repeatable form. Leave a few reps in reserve; no max attempts are programmed.'
      : `Aim for ${built.levelConfig.effort}. Stop a set while you can still keep your form steady.`;

  result.innerHTML = `
    <div class="result-head"><div><div class="eyebrow muted">YOUR BOMBERFIT SESSION</div><h2>${built.sessionTitle}</h2><p>${built.sessionSubtitle}</p></div><span class="result-level">${levelNames[level].toUpperCase()}</span></div>
    <div class="result-meta"><span>◷ <strong>${durationLabel}</strong></span><span>◎ <strong>${focusNames[focus]}</strong></span></div>
    <div class="result-warmup"><strong>Warm up</strong><br>${warmup}</div>
    <div class="exercise-list">${built.rows.map((row, index) => `<div class="exercise-row"><span class="exercise-index">${String(index + 1).padStart(2, '0')}</span><div><div class="exercise-name">${row.name}</div><div class="exercise-detail">${row.detail}</div></div><span class="exercise-tag">${row.type}</span></div>`).join('')}</div>
    <div class="result-cue">${cue}${built.liftStyle ? ' Equipment selection changes these to strength-pattern alternatives; they are not competition-lift practice.' : ''}</div>
    <div class="result-actions"><button type="button" id="regenerate-workout">↻ Make another</button><button type="button" id="copy-workout">▣ Copy plan</button></div>
    <p class="result-feedback" id="result-feedback" aria-live="polite"></p>`;

  document.querySelector('#regenerate-workout').addEventListener('click', () => makeResult(data));
  document.querySelector('#copy-workout').addEventListener('click', () => copyPlan(built, data, warmup, cue));
}

async function copyPlan(built, data, warmup, cue) {
  const text = [
    `BomberFit · ${built.sessionTitle}`,
    `${levelNames[data.level]} · ${focusNames[data.focus]} · ${data.duration} minutes · ${built.sessionSubtitle}`,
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
    duration: formData.get('duration')
  };
  makeResult(data);
  if (window.matchMedia('(max-width: 760px)').matches) {
    document.querySelector('#result-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

document.querySelectorAll('[data-goal]').forEach(card => {
  card.addEventListener('click', () => {
    const option = document.querySelector(`input[name="style"][value="${card.dataset.goal}"]`);
    if (option) option.checked = true;
  });
});
