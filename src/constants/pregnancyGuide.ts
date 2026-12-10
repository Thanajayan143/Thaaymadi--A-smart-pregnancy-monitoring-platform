export const PREGNANCY_SOURCES={weeks:'https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/',nutrition:'https://www.nhs.uk/pregnancy/keeping-well/have-a-healthy-diet/',activity:'https://www.nhs.uk/pregnancy/keeping-well/exercise/',movements:'https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/',rest:'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/tiredness/'};
// General education, not individual predictions. Clinician review is required before clinical rollout.
const DEVELOPMENT=[
 'Pregnancy dating starts from the first day of the last menstrual period. Conception usually has not occurred yet.',
 'Ovulation and conception may occur around this stage; cycles and timing vary. There may not yet be an embryo.',
 'After fertilisation, early cells divide and travel toward the uterus. Exact timing varies.',
 'Implantation and early development may be underway. Contact a maternity professional when pregnancy is confirmed.',
 'Early structures that will form the brain, spinal cord and heart begin developing.',
 'The embryo is developing rapidly; early limb structures begin to appear.',
 'The brain and facial structures continue developing. An individual scan is needed to assess your pregnancy.',
 'Early arms and legs are developing further as the embryo grows.',
 'Facial features and major body structures continue forming.',
 'The developing baby enters the fetal stage; body structures continue maturing.',
 'The head and body continue developing, with fingers and toes becoming more distinct.',
 'Organs and muscles continue developing. A dating scan may help establish gestational age.',
 'The second-trimester period approaches; growth and organ development continue.',
 'Body proportions gradually change, and limbs continue developing.',
 'Bones and muscles continue developing; the baby may move without you feeling it yet.',
 'Movement continues to develop. First felt movements vary between pregnancies.',
 'Growth continues, including developing muscles and body tissues.',
 'Your baby continues growing. Discuss the purpose and timing of the mid-pregnancy scan with your care team.',
 'Skin and sensory structures continue developing. Scan findings must come from the actual clinical report.',
 'Around mid-pregnancy, the clinical anatomy scan can assess development; it does not identify every condition.',
 'Your baby continues moving and growing. Some mothers are becoming more familiar with their movement pattern.',
 'The developing senses and body systems continue maturing.',
 'Lung development continues; babies born this early need specialist care.',
 'Growth and lung development continue. Tell your maternity team if you have not felt movement by 24 weeks.',
 'The baby continues growing and developing its movement pattern.',
 'Brain and sensory development continue. Your own scan and clinician review are the sources of individual findings.',
 'The end of the second trimester approaches, with ongoing brain and lung development.',
 'The third-trimester period begins; growth and organ maturation continue.',
 'Your baby continues gaining body tissue, while the brain and lungs continue developing.',
 'Growth continues; there is no single expected movement count for every baby.',
 'The brain, lungs and other systems continue maturing.',
 'Growth continues and babies may change position. A clinician can assess actual presentation.',
 'The baby continues developing reserves and maturing organ systems.',
 'Lungs and other systems are still maturing. Earlier births may need additional neonatal support.',
 'Your baby continues growing; clinical assessments guide care rather than a week number alone.',
 'Your care team may discuss the baby’s position and preparations for birth.',
 'Birth may occur near this stage, but timing varies. Continue monitoring the usual movement pattern.',
 'Your baby continues maturing as birth approaches. Discuss your birth plan and when to call the maternity unit.',
 'Birth may be approaching. Clinical assessment, not symptoms alone, establishes labour progress.',
 'The estimated due date is a guide, not a deadline. Discuss follow-up and next steps with your maternity team.'
];
export interface PregnancyWeekGuide {week:number;development:string;nutrition:string;activity:string;rest:string;symptoms:string;source:string;}
export function pregnancyWeekGuide(week:number):PregnancyWeekGuide {
 const stage=week<=12?1:week<=27?2:3;
 return {week,development:DEVELOPMENT[week-1],nutrition:stage===1?'Choose a varied, balanced range of foods and follow food-safety advice. If nausea makes eating or drinking difficult, discuss it with your care team. No supplement dose is prescribed by this guide.':stage===2?'Continue a balanced variety of foods, with attention to food hygiene and hydration. Individual needs, allergies and diabetes-related advice should come from your clinician.':'Continue varied foods and safe food preparation. Smaller meals may be more comfortable for some people, but do not follow a restrictive diet without clinician advice.',activity:'If your clinician has not advised restrictions, gentle familiar activity may be suitable. Do not start a new vigorous activity. Stop if uncomfortable, dizzy, too hot or unwell; ask your maternity team for individual advice.',rest:stage===3?'Rest when needed. Discuss sleep difficulties with your maternity team; NHS guidance advises going to sleep on your side from 28 weeks.':'Allow time for rest and discuss sleep or fatigue concerns with your care team.',symptoms:stage===1?'Nausea, tiredness, breast tenderness or changes in appetite can occur. Experiences vary; this does not mean every symptom is harmless.':stage===2?'Some mothers notice back discomfort, constipation, indigestion or changes in movement sensations. Ask your clinician about new, persistent or concerning symptoms.':'Back discomfort, indigestion, difficulty sleeping or pelvic discomfort can occur. New pain, bleeding, fluid leakage or changed movements need care-team advice, not an assumption that they are normal.',source:week<4?PREGNANCY_SOURCES.weeks:`${PREGNANCY_SOURCES.weeks}${stage===1?'1st':stage===2?'2nd':'3rd'}-trimester/week-${week}/`};
}
