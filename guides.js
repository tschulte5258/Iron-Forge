function mobilityKind73(name){let n=String(name||'').trim().toLowerCase();if(/\bwarm[ -]?up\b/.test(n))return 'Warm-up';if(/\bcool[ -]?down\b/.test(n))return 'Cooldown';if(/\bmobility\b|\bstretch(?:es|ing)?\b/.test(n))return 'Mobility';return ''}
function category(r){const n=String(r[5]).toLowerCase(),kind=mobilityKind73(n);if(kind==='Warm-up')return 0;if(kind)return 4;if(r[4]==='PM'||n.includes('aerobic'))return 3;if(['acceleration','landing','ladder','agility','medicine ball','explosive','hang power'].some(x=>n.includes(x)))return 1;return 2;}
const routines={
 lowerWarm:[['Easy bike or walk','1 × 2 min'],['Ankle knee-to-wall','1 × 8/side'],['90/90 hip switches','1 × 6/side'],['Adductor rockbacks','1 × 6/side'],['Glute bridges','1 × 10'],['Bodyweight squats','1 × 8'],['A-march','2 × 10 yd']],
 upperWarm:[['Easy row or bike','1 × 2 min'],['Arm circles','1 × 10 each direction'],['Thoracic rotations','1 × 6/side'],['Wall slides','1 × 8'],['Band pull-aparts','1 × 12'],['Scapular push-ups','1 × 8']],
 fieldWarm:[['Brisk walk','1 × 2 min'],['Ankle knee-to-wall','1 × 8/side'],['Leg swings','1 × 8 each direction/side'],['A-march','2 × 10 yd'],['Lateral shuffle (easy)','2 × 10 yd each way'],['Progressive build-up (submaximal)','2 × 10 yd']],
 lowerCool:[['Easy walk','1 × 1 min'],['Couch stretch','1 × 30 sec/side'],['Hamstring stretch','1 × 30 sec/side'],['Calf stretch','1 × 30 sec/side'],['90/90 hip switches','1 × 6/side']],
 upperCool:[['Easy walk','1 × 1 min'],['Doorway pec stretch','1 × 30 sec/side'],['Lat stretch','1 × 30 sec/side'],['Thoracic rotations','1 × 6/side'],['Wall slides','1 × 8']],
 fullCool:[['Easy walk','1 × 2 min'],['Ankle knee-to-wall','2 × 8/side'],['90/90 hip switches','2 × 6/side'],['Adductor rockbacks','2 × 8/side'],['Couch stretch','1 × 30 sec/side'],['Hamstring stretch','1 × 30 sec/side'],['Thoracic rotations','1 × 8/side'],['Wall slides','1 × 10']]};
const mobilityPresets73=[['Lower body warm-up','lowerWarm','8–10 min'],['Upper body warm-up','upperWarm','8 min'],['Field / agility warm-up','fieldWarm','10 min'],['Lower body cooldown','lowerCool','5–10 min'],['Upper body cooldown','upperCool','5–10 min'],['Full-body mobility','fullCool','15 min']];
function routineFor(r){const preset=mobilityPresets73.find(x=>x[0].toLowerCase()===String(r[5]).toLowerCase());if(preset)return routines[preset[1]];if(String(r[5]).startsWith('Mobility: ')){let name=r[5].slice(10);return [[name,String(r[7]||'')]]}if(!['dynamic warm-up','cooldown / mobility'].includes(String(r[5]).toLowerCase()))return [[String(r[5]),String(r[7]||'As prescribed')]];const upper=['Tuesday','Friday'].includes(r[3]);return category(r)===0?routines[upper?'upperWarm':r[3]==='Wednesday'?'fieldWarm':'lowerWarm']:routines[upper?'upperCool':'lowerCool'];}
const drill = (name,dose,how)=>({name,dose,how});
const ladderDrills=[
 drill('One foot in each square','2 passes','Alternate feet with one contact in each square. Use a natural arm swing and short, light steps.'),
 drill('Two feet in each square','2 passes','Step left-right into each square before moving forward. Stay tall with soft knees.'),
 drill('Lateral two-in','1 pass each direction','Face sideways, step lead foot then trail foot into each square. Do not cross feet.'),
 drill('In-in-out-out','2 passes','Step both feet into a square, then both feet outside on either side; progress to the next square.'),
 drill('Ickey shuffle','2 passes','Step two feet inside, one outside, then lead into the next square and alternate sides.')];
const brake=drill('Forward acceleration and braking','3 × 15 yd; 60 s rest','Place cones at 0, 10 and 15 yd. Accelerate 10 yd, then shorten steps and lower hips to stop gradually within the last 5 yd. Hold for 2 s; extend the braking zone if needed.');
const shuffle=drill('Lateral shuffle and stop','2 × 5 yd each way; 60 s rest','Set a center cone and cones 5 yd to each side. Shuffle from center without crossing feet, stop under control and hold 2 s. Walk back.');
const backpedal=drill('Backpedal to forward acceleration','3 reps; 60 s rest','Start at the center cone, backpedal 5 yd, transition without twisting and run forward 10 yd. Leave extra room to slow beyond the finish.');
const cut45=drill('45-degree planned cut','2 reps per side; 60 s rest','Approach a cone over 5 yd, slow before it, plant under your hips and exit diagonally for 5 yd. Alternate left/right; stay balanced.');
const shuttle=drill('5-10-5 pro agility shuttle','3 reps, alternating start side; 90 s rest','Place three cones 5 yd apart. Start in middle, travel 5 yd to one end, 10 yd to opposite end, then 5 yd through middle. Brake before turning; touch line only if comfortable. Allow runout.');
const reactive=drill('Partner mirror / cue drill','4 × 5–8 s; 60 s rest','Face a partner 3–5 yd away inside a small marked area. Mirror controlled lateral steps on their cue, or use a partner pointing left/right. Stop on cue. If solo, use a preplanned left/right sequence instead.');
const planCut=drill('Planned 45–90° cuts','2 reps each side; 60 s rest','Approach for 5–10 yd, brake before a cone, change direction toward a marked exit cone and accelerate 5 yd. Start with 45° and widen only if controlled.');
const easyBrake=drill('Easy forward brake','2 × 10 yd approach + 5 yd stop; 60 s rest','Jog easily and stop gradually using several short steps. Hold your finish 2 s. No hard plants.');
const easyShuffle=drill('Easy lateral shuffle and stop','1–2 × 5 yd each way; 60 s rest','Shuffle slowly with soft knees. Stop upright and balanced. Walk back.');
const phaseIndex=w=>w<=4?0:w<=8?1:w<=12?2:w<=16?3:w<=20?4:w<=24?5:6;
const easyWeek=w=>[4,8,12,16,20,24,28,29].includes(w);
function guideFor(r){
 const n=r[5],w=Number(r[2]),p=phaseIndex(w),easy=easyWeek(w),note=String(r[11]||'');
 const dose=`${r[6]} × ${r[7]}${r[8]?'; '+r[8]+' s rest':''}`;
 if(n==='Ladder coordination')return {title:'Ladder footwork · 5 min',cue:easy?'Easy technique: one pass per drill, walk back.':'Walk back between passes. Week 1–3: 50–60% effort; later build rhythm and accuracy, not maximal speed. Stop at 5 min.',items:easy?ladderDrills.map(d=>({...d,dose:d.name==='Lateral two-in'?'1 easy pass each way':'1 easy pass'})):ladderDrills};
 if(n==='Agility / braking'){
  if(easy)return {title:'Deload · controlled technique',cue:'Easy effort only (about 40–50%). No hard cuts. Finish within 12 min; do not fill spare time with extra reps.',items:[easyBrake,easyShuffle]};
  const phases=[
   ['Controlled braking','50–60% effort; finish within 12 min. Use 60 s recovery between reps.',[brake,shuffle,backpedal]],
   ['Introduce 45° cuts','Easy/submaximal, around 60–70%; stop at 12 min.',[ {...brake,dose:'2 × 15 yd; 60 s rest'},cut45,{...shuffle,dose:'1 × 5 yd each way; 60 s rest'}]],
   ['5-10-5 technique','Around 60–75%; learn the turns before speed. Stop at 12 min.',[{...brake,dose:'2 × 15 yd; 60 s rest'},shuttle]],
   ['Planned direction changes','75–85% only if ready; shorten the approach if braking is poor. Stop at 12 min.',[{...brake,dose:'2 × 15 yd; 60 s rest'},planCut,{...shuttle,dose:'2 controlled reps; 90 s rest'}]],
   ['Reactive agility','Begin at 60–70%; increase only with control. Quality over reacting fast. Stop at 12 min.',[{...brake,dose:'2 × 15 yd; 60 s rest'},reactive]],
   ['Mixed planned and reactive cuts','Submaximal first, progress toward 75–85% if tolerated. Stop at 12 min.',[{...planCut,dose:'1–2 reps each side; 60 s rest'},reactive]],
   ['Shuttle reassessment','Practice first. If fully ready, test 1–2 timed reps with full recovery; otherwise keep it submaximal. Stop at 12 min.',[{...brake,dose:'2 easy × 15 yd; 60 s rest'},{...shuttle,dose:'1 practice + 1–2 timed reps if ready; 2–3 min rest'}]]
  ];const [title,cue,items]=phases[p];return {title,cue,items};
 }
 if(n==='Acceleration')return {title:'Acceleration session',cue:'Use the programmed distance and effort. Warm up first; rest longer than listed if needed for full recovery. Leave a clear runout.',items:[drill('Standing two-point start',r[7]+'; '+r[8]+' s rest (or longer)','Mark the prescribed distance with cones. Stagger feet, lean slightly forward, push the ground back, drive arms and build speed smoothly. Do not reach forward with the foot or stop abruptly. '+(easy?'Easy technique only.':p===6?'Keep efforts controlled; testing only if fully ready.':''))]};
 if(n==='Landing / jump'){
  const jumps=[
   drill('Snap-down / low jump',dose,'Rise onto toes with arms up; lower into an athletic stance and stick for 2 s. If ready, use a small two-foot jump and land softly; choose one variation.'),
   drill('Low box jump',dose,'Use a stable low box, swing arms and jump with both feet. Land balanced with soft knees; stand tall and step down. Do not jump down.'),
   drill('Standing broad jump',dose,'Hinge slightly, swing arms and jump forward. Land on both feet, absorb through hips and knees and hold 2 s. Walk back.'),
   r[3]==='Monday'?drill('Vertical jump',dose,'Dip slightly and drive upward; land softly on both feet and reset.'):drill('Lateral step-stick',dose,'Step sideways onto one foot, absorb gently and hold 2 s. Alternate sides across total reps.'),
   drill('Lateral bound / stick',dose,'Push gently to one side, land on the opposite foot and stick for 2 s. Alternate sides across total reps. Use a lateral step if balance is poor.'),
   r[3]==='Monday'?drill('Broad jump',dose,'Jump forward and stick the landing; reset fully between reps.'):drill('Vertical or lateral bound',dose,'Choose one familiar jump variation. Stick each landing; alternate sides for lateral bounds.'),
   drill('Quality vertical or broad jump',dose,'Choose one familiar jump and repeat with consistent setup. Test only if fully ready; otherwise use controlled quality repetitions.')];
  return {title:'Landing and jump technique',cue:(easy?'Deload: low amplitude, no testing. ':'')+'Use the total sets/reps shown, not additional jump volume. Reset after each rep; stop if landing quality declines.',items:[easy&&p>=4?drill('Low snap-down / step-stick',dose,'Practice a soft controlled landing or lateral step and hold. Keep impact low.'):jumps[p]]};
 }
 if(n==='Hang power clean or med-ball scoop throw')return {title:'Choose one power movement',cue:'Do not perform both as extra volume. Cleans only if proficient; use a light ball and clear throwing area.',items:[drill('Hang power clean',dose,'Start with the bar above knees, hinge, extend hips rapidly and receive in a shallow front rack. Reset each rep; no grinding.'),drill('Medicine ball scoop throw (alternative)',dose,'Hold a light ball low, hinge slightly and extend hips to throw forward/up into a safe open area. Retrieve after it stops.')]};
 if(n==='Medicine ball chest pass')return {title:'Upper-body power',cue:'Light ball; every throw crisp. Use a suitable wall or partner and clear surroundings.',items:[drill(n,dose,'Stand athletic with ball at chest. Drive both arms forward quickly and release straight ahead. Reset between reps.')]};
 if(n==='Rotational medicine ball throw'||n==='Medicine ball rotational throw')return {title:'Rotational power',cue:'Use a light ball and suitable wall/open area. Pivot feet with hips; avoid twisting a planted knee.',items:[drill('Rotational medicine ball throw',dose,'Stand sideways to target, load hips, rotate hips and trunk together and release at chest/waist height. Reset and repeat both sides.')]};
 if(n==='Explosive push-up')return {title:'Upper-body explosive work',cue:'Use an incline if needed; stop before power or landing control falls.',items:[drill(n,dose,'Brace trunk, lower under control, press rapidly, and if hands leave surface land softly with elbows slightly bent. Reset. No clap required.')]};
 if(n==='Farmer carry')return {title:'Loaded carry',cue:'Choose a manageable load; leave clear space to turn.',items:[drill(n,dose,'Hold dumbbells at sides, ribs stacked over hips, walk with short steady steps and set weights down under control.')]};
 if(n==='Bike / walk / row'||n==='Easy aerobic work')return {title:'Zone 2 / conversational cardio',cue:'RPE 3–4/10, able to speak full sentences. Choose ONE mode. Secondary sessions separate by about 6 h when practical; use the duration on this card.',items:[drill('Bike / brisk or incline walk / row',r[7],'Start easy, adjust resistance or pace until breathing is elevated but controlled. Jog only if cleared and impact tolerated; no hard intervals.')]};
 return null;
}
