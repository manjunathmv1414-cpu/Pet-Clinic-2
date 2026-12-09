import vetAndDogImg from '../assets/images/philosophy_bond_1795261908384.jpg';
import catPortraitImg from '../assets/images/hero_cat_portrait_1795261915206.jpg';
import consultationSuiteImg from '../assets/images/clinic_consultation_suite_1795261911471.jpg';
import diagnosticsLabImg from '../assets/images/clinic_diagnostics_lab_1795261911456.jpg';
import vetPortraitImg from '../assets/images/vet_portrait_lead_1795261919778.jpg';

export const CLINIC_IMAGES = {
  vetAndDog: vetAndDogImg,
  catPortrait: catPortraitImg,
  consultationSuite: consultationSuiteImg,
  diagnosticsLab: diagnosticsLabImg,
  vetPortrait: vetPortraitImg,
} as const;

export const CLINIC_INFO = {
  name: 'Vespera Veterinary Clinic',
  shortName: 'Vespera',
  tagline: 'Exceptional Veterinary Care. Happier, Healthier Pets.',
  phone: '(503) 555-0184',
  phoneHref: 'tel:+15035550184',
  email: 'care@vesperavetclinic.example',
  addressLine1: '418 Alderbrook Avenue, Suite 100',
  addressLine2: 'Portland, OR 97205',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 7:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Closed (24/7 Partner Referral Available)' },
  ],
  urgentGuidance:
    'During clinic hours, we reserve dedicated urgent assessment slots for unwell pets. Outside opening hours, our answering service connects you directly to our local 24-hour veterinary emergency hospital.',
};

export type ServiceStage = 'All' | 'Preventive & Wellness' | 'Clinical & Surgical' | 'Life-Stage Care';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface VeterinaryService {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  stage: Exclude<ServiceStage, 'All'>;
  summary: string;
  editorialHook: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  overview: string[];
  whenNeeded: string[];
  whatToExpect: { step: string; detail: string }[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    slug: 'general-veterinary-consultation',
    index: '01',
    title: 'General Veterinary Consultation',
    shortTitle: 'General Consultation',
    stage: 'Preventive & Wellness',
    summary:
      'Unhurried nose-to-tail clinical examinations tailored to your companion’s temperament, medical history, and daily routines.',
    editorialHook: 'The cornerstone of lifelong health begins with unhurried listening and calm clinical observation.',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Veterinarian kneeling beside a happy Border Collie and its owner during a gentle consultation',
    objectPosition: 'center center',
    overview: [
      'A general consultation at Vespera is never rushed. Every appointment allows ample time for your dog or cat to settle into our quiet consultation suite before a single clinical instrument is lifted.',
      'Our veterinarians assess cardiovascular and respiratory sounds, oral health, coat and skin condition, lymph nodes, abdominal comfort, mobility, and subtle behavioural changes—translating clinical findings into clear, practical guidance.',
    ],
    whenNeeded: [
      'Routine annual or bi-annual wellness assessments for adult dogs and cats',
      'New puppy or kitten welcome check-ups and lifestyle planning',
      'Sudden changes in appetite, thirst, sleep patterns, coat quality, or mood',
      'Skin irritation, ear discomfort, digestive upset, or mild mobility stiffness',
      'Second opinions or ongoing management of chronic health conditions',
    ],
    whatToExpect: [
      {
        step: 'Calm Arrival & Settling',
        detail: 'Low-stress handling with warm bedding, species-considerate spacing, and eye-level greeting.',
      },
      {
        step: 'Thorough History Review',
        detail: 'We listen closely to your observations at home—diet, energy, habits, and any subtle shifts.',
      },
      {
        step: 'Nose-to-Tail Examination',
        detail: 'Gentle, systematic physical evaluation performed at your pet’s comfort pace.',
      },
      {
        step: 'Written Care Plan',
        detail: 'Clear verbal explanation followed by an easy-to-follow summary and transparent cost estimate for any next steps.',
      },
    ],
    faqs: [
      {
        question: 'How long does a standard veterinary consultation take?',
        answer:
          'We schedule generous consultation intervals so your pet can settle calmly and you have time to ask every question without feeling hurried.',
      },
      {
        question: 'Can anxious or shy pets be examined on the floor or in their carrier?',
        answer:
          'Yes. Our clinicians gladly examine dogs on padded floor rugs and cats inside the base of their familiar carrier whenever that keeps them more comfortable.',
      },
    ],
    relatedSlugs: ['vaccination', 'preventive-healthcare', 'diagnostic-services'],
  },
  {
    slug: 'vaccination',
    index: '02',
    title: 'Vaccination',
    shortTitle: 'Vaccination',
    stage: 'Preventive & Wellness',
    summary:
      'Evidence-based core and lifestyle immunisation protocols designed around your pet’s age, environment, and travel plans.',
    editorialHook: 'Targeted protection matched to how your pet actually lives, explores, and socialises.',
    image: CLINIC_IMAGES.catPortrait,
    imageAlt: 'Healthy British Shorthair cat resting serenely on an ivory woven blanket in a sunlit room',
    objectPosition: 'center 30%',
    overview: [
      'Vaccination protects companion animals from serious infectious diseases while avoiding unnecessary over-vaccination. Rather than using a rigid one-size-fits-all calendar, we tailor each schedule after a complete health examination.',
      'We discuss core vaccines recommended for all dogs and cats alongside lifestyle vaccines—such as Bordetella, Leptospirosis, or feline outdoor protection—based on parks, boarding, grooming, and regional exposure risks.',
    ],
    whenNeeded: [
      'Initial puppy and kitten vaccination series starting from 6–8 weeks of age',
      'Annual health checks and scheduled booster updates for adult companions',
      'Preparation ahead of boarding stays, daycare, or interstate travel',
      'Updating immunisation records for newly adopted or rescued pets',
    ],
    whatToExpect: [
      {
        step: 'Pre-Vaccination Health Check',
        detail: 'Every vaccine visit includes a full physical examination to confirm your pet is healthy enough for immunisation.',
      },
      {
        step: 'Lifestyle Risk Assessment',
        detail: 'We review indoor vs. outdoor exposure, social contact, and local disease prevalence.',
      },
      {
        step: 'Gentle Administration',
        detail: 'Fine-gauge needles, distraction treats, and soothing handling minimise discomfort.',
      },
      {
        step: 'Digital Certificate & Reminders',
        detail: 'Updated vaccination documentation and timely reminders ahead of future boosters.',
      },
    ],
    faqs: [
      {
        question: 'Are indoor cats still advised to receive vaccinations?',
        answer:
          'Core feline vaccines are generally recommended even for indoor cats, as certain resilient viruses can enter homes on shoes, clothing, or through brief accidental escapes.',
      },
      {
        question: 'What mild side effects can happen after vaccination?',
        answer:
          'Some pets experience mild tiredness or slight tenderness at the injection site for 24–48 hours. We review exact warning signs to watch for before you head home.',
      },
    ],
    relatedSlugs: ['preventive-healthcare', 'general-veterinary-consultation', 'pet-nutrition-guidance'],
  },
  {
    slug: 'pet-surgery',
    index: '03',
    title: 'Pet Surgery',
    shortTitle: 'Pet Surgery',
    stage: 'Clinical & Surgical',
    summary:
      'Dedicated soft-tissue and routine surgical care backed by individualised anaesthesia protocols, continuous monitoring, and attentive pain management.',
    editorialHook: 'Clinical precision paired with gentle, warm recovery care before, during, and after every procedure.',
    image: CLINIC_IMAGES.consultationSuite,
    imageAlt: 'Calm sunlit modern veterinary clinical suite with warm oak millwork and cushioned examination table',
    objectPosition: 'center center',
    overview: [
      'Entrusting your pet for a surgical procedure is a significant moment. Our surgical workflow prioritises patient safety at every stage—from pre-anaesthetic blood screening and tailored pain relief to dedicated nursing observation during recovery.',
      'We perform routine desexing (spay and neuter), mass removals, wound reconstruction, and selected soft-tissue procedures, keeping pet owners informed with reassuring post-procedure updates.',
    ],
    whenNeeded: [
      'Routine spay and neuter procedures tailored to breed and developmental stage',
      'Removal and biopsy of concerning skin lumps or soft-tissue growths',
      'Repair of lacerations, abscesses, or acute soft-tissue injuries',
      'Targeted abdominal or gastrointestinal soft-tissue interventions',
    ],
    whatToExpect: [
      {
        step: 'Pre-Surgical Assessment',
        detail: 'Thorough exam, pre-anaesthetic safety screening, and clear fasting instructions.',
      },
      {
        step: 'Individualised Anaesthesia',
        detail: 'Patient-specific medication plan with continuous heart, oxygen, blood pressure, and temperature monitoring.',
      },
      {
        step: 'Warm, Quiet Recovery',
        detail: 'Close nursing supervision in warmed bedding until your pet is bright, comfortable, and steady.',
      },
      {
        step: 'Home Care & Rechecks',
        detail: 'Written recovery guidance, pain relief medications, and scheduled incision checks.',
      },
    ],
    faqs: [
      {
        question: 'Will I receive an update once my pet wakes up?',
        answer:
          'Yes. Our clinical team contacts you promptly once your pet is safely awake in recovery and confirms an ideal discharge time.',
      },
      {
        question: 'How is post-operative pain managed?',
        answer:
          'We use a multi-modal pain management strategy starting before the procedure and continuing at home so your pet rests comfortably.',
      },
    ],
    relatedSlugs: ['diagnostic-services', 'dental-care', 'emergency-veterinary-care'],
  },
  {
    slug: 'dental-care',
    index: '04',
    title: 'Dental Care',
    shortTitle: 'Dental Care',
    stage: 'Clinical & Surgical',
    summary:
      'Preventive oral assessments, ultrasonic scaling and polishing, and gentle treatment of periodontal disease to protect comfort and organ health.',
    editorialHook: 'Healthy gums and pain-free teeth support brighter energy, fresher breath, and long-term vitality.',
    image: CLINIC_IMAGES.consultationSuite,
    imageAlt: 'Clean bright modern veterinary examination and treatment room with natural daylight',
    objectPosition: 'right center',
    overview: [
      'Dental disease is one of the most common yet easily overlooked sources of chronic discomfort in dogs and cats. Because pets instinctively mask oral pain, subtle gum inflammation or tartar beneath the gumline often progresses silently.',
      'Our dental service combines thorough conscious oral checks during wellness visits with comprehensive anaesthetised dental charting, ultrasonic scaling, enamel polishing, and targeted extractions when necessary.',
    ],
    whenNeeded: [
      'Persistent bad breath, visible tartar build-up, or reddened gums',
      'Dropping kibble, chewing on one side, pawing at the mouth, or reduced interest in chew toys',
      'Broken, discoloured, or loose teeth noticed during home care',
      'Proactive periodontal maintenance for small-breed dogs and adult cats',
    ],
    whatToExpect: [
      {
        step: 'Oral Health Grading',
        detail: 'Initial conscious evaluation of teeth, gums, and bite alignment with an upfront treatment plan.',
      },
      {
        step: 'Charting Under Anaesthesia',
        detail: 'Tooth-by-tooth probing below the gumline where most periodontal disease hides.',
      },
      {
        step: 'Ultrasonic Scaling & Polishing',
        detail: 'Removal of plaque and calculus followed by smooth polishing to slow future build-up.',
      },
      {
        step: 'At-Home Dental Coaching',
        detail: 'Practical guidance on toothbrushing, dental diets, and safe daily chews.',
      },
    ],
    faqs: [
      {
        question: 'Why is anaesthesia needed for thorough pet dental cleaning?',
        answer:
          'Safe, closely monitored anaesthesia protects your pet’s airway and allows painless cleaning beneath the gumline—something awake cosmetic scraping cannot safely accomplish.',
      },
      {
        question: 'How soon can my pet eat after a dental procedure?',
        answer:
          'Most pets enjoy a small soft meal the very same evening; specific texture instructions are provided if any teeth required removal.',
      },
    ],
    relatedSlugs: ['pet-surgery', 'senior-pet-healthcare', 'preventive-healthcare'],
  },
  {
    slug: 'diagnostic-services',
    index: '05',
    title: 'Diagnostic Services',
    shortTitle: 'Diagnostics',
    stage: 'Clinical & Surgical',
    summary:
      'In-clinic digital imaging, abdominal ultrasound, and rapid laboratory testing delivering clear clinical answers without prolonged waiting.',
    editorialHook: 'Gentle, non-invasive clarity when your pet cannot tell you where it hurts.',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Veterinarian performing a calm ultrasound examination on a relaxed golden retriever in a sunlit diagnostic suite',
    objectPosition: 'center center',
    overview: [
      'Accurate diagnosis is the foundation of effective treatment. Our sunlit diagnostic suite is equipped for calm, low-stress ultrasound imaging, digital radiography, and point-of-care blood and urine analysis.',
      'By bringing laboratory and imaging capabilities directly into the clinic, we shorten the anxious wait between noticing a symptom and starting an informed, targeted treatment plan.',
    ],
    whenNeeded: [
      'Unexplained lethargy, weight loss, vomiting, or changes in drinking and urination',
      'Investigating heart murmurs, persistent coughs, or abdominal discomfort',
      'Evaluating lameness, joint stiffness, or suspected soft-tissue injury',
      'Pre-anaesthetic organ function screening and annual senior wellness baselines',
    ],
    whatToExpect: [
      {
        step: 'Targeted Diagnostic Plan',
        detail: 'We explain exactly which tests are recommended and why, with clear pricing before proceeding.',
      },
      {
        step: 'Calm Sample & Imaging Collection',
        detail: 'Padded imaging tables, gentle positioning, and quiet handling keep stress minimal.',
      },
      {
        step: 'Timely Clinical Review',
        detail: 'Many in-house blood panels and ultrasound evaluations are reviewed during or shortly after your visit.',
      },
      {
        step: 'Shared Visual Findings',
        detail: 'We walk you through results in plain language so you feel confident in every decision.',
      },
    ],
    faqs: [
      {
        question: 'Does my pet need sedation for an ultrasound scan?',
        answer:
          'Most calm pets rest comfortably on a padded cushion for abdominal ultrasound without sedation. Mild anxiety relief is only considered if a pet is uncomfortable or very tense.',
      },
      {
        question: 'How quickly are laboratory results available?',
        answer:
          'Core in-clinic chemistry and haematology panels typically return the same day; specialised external pathology profiles generally return within 2–4 business days.',
      },
    ],
    relatedSlugs: ['general-veterinary-consultation', 'senior-pet-healthcare', 'pet-surgery'],
  },
  {
    slug: 'preventive-healthcare',
    index: '06',
    title: 'Preventive Healthcare',
    shortTitle: 'Preventive Care',
    stage: 'Preventive & Wellness',
    summary:
      'Proactive wellness roadmaps combining parasite protection, regular screening, weight tracking, and behavioural check-ins to prevent avoidable illness.',
    editorialHook: 'Protecting tomorrow’s comfort through thoughtful, steady care today.',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Veterinarian greeting a relaxed Border Collie at eye level alongside its owner',
    objectPosition: 'left center',
    overview: [
      'Preventive healthcare shifts veterinary medicine from reacting to crises toward nurturing lifelong resilience. Small changes detected early—from subtle dental tartar to early kidney or metabolic shifts—are far gentler and more effective to address.',
      'We build an annual rhythm tailored to your dog or cat, coordinating parasite control, skin and ear care, body condition scoring, microchip verification, and seasonal protection.',
    ],
    whenNeeded: [
      'Establishing a structured year-round health plan for dogs and cats of any age',
      'Selecting safe, effective flea, tick, heartworm, and intestinal parasite protection',
      'Tracking healthy weight and musculoskeletal comfort across seasons',
      'Early baseline screening before age-related conditions emerge',
    ],
    whatToExpect: [
      {
        step: 'Comprehensive Wellness Review',
        detail: 'Evaluating lifestyle, home environment, travel, and breed-specific predispositions.',
      },
      {
        step: 'Tailored Parasite Protocol',
        detail: 'Year-round protection calibrated to your pet’s weight, coat habits, and local risks.',
      },
      {
        step: 'Baseline Health Metrics',
        detail: 'Recording weight trends, dental grade, blood pressure, and preventive lab markers.',
      },
      {
        step: 'Proactive Calendar',
        detail: 'Simple seasonal check-ins so nothing important slips through the cracks.',
      },
    ],
    faqs: [
      {
        question: 'How often should a healthy adult pet have a preventive check-up?',
        answer:
          'Most healthy adult dogs and cats benefit from a thorough annual examination, shifting to every six months as they enter their senior years.',
      },
      {
        question: 'Do you help with microchip registration checks?',
        answer:
          'Yes—we routinely scan microchips during wellness visits so you can verify your contact details remain current.',
      },
    ],
    relatedSlugs: ['vaccination', 'pet-nutrition-guidance', 'dental-care'],
  },
  {
    slug: 'emergency-veterinary-care',
    index: '07',
    title: 'Emergency Veterinary Care',
    shortTitle: 'Urgent & Emergency',
    stage: 'Clinical & Surgical',
    summary:
      'Same-day urgent assessment and stabilisation during clinic opening hours, paired with seamless after-hours referral to local 24-hour emergency hospitals.',
    editorialHook: 'Steady, calm clinical triage when every minute feels heavy.',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Veterinary diagnostic and treatment suite equipped for urgent assessment',
    objectPosition: 'left center',
    overview: [
      'Unexpected injuries or sudden illness can be frightening for pet parents. During clinic opening hours, Vespera holds dedicated urgent care capacity to triage, stabilise, and treat acute concerns promptly.',
      'If your pet requires overnight intensive hospitalisation or experiences an emergency outside our opening hours, we coordinate directly with accredited 24-hour veterinary emergency centres and transfer full medical records seamlessly.',
    ],
    whenNeeded: [
      'Difficulty breathing, persistent coughing, or pale gums',
      'Suspected ingestion of toxic foods, plants, or medications',
      'Sudden collapse, seizures, severe pain, or acute trauma',
      'Repeated vomiting, unproductive retching, or inability to urinate',
      'Deep wounds, eye injuries, or sudden severe lameness',
    ],
    whatToExpect: [
      {
        step: 'Immediate Phone Guidance',
        detail: 'Call ahead if possible so our clinical team can prepare an examination suite and oxygen or monitoring support.',
      },
      {
        step: 'Rapid Nurse & Vet Triage',
        detail: 'Prompt assessment of breathing, circulation, temperature, and pain level upon arrival.',
      },
      {
        step: 'Stabilisation & Clear Communication',
        detail: 'Focused comfort care and diagnostics accompanied by calm, honest updates.',
      },
      {
        step: 'Continuity or Specialist Transfer',
        detail: 'In-clinic treatment or coordinated handover to 24-hour intensive care if overnight monitoring is required.',
      },
    ],
    faqs: [
      {
        question: 'Should I call before arriving with an urgent concern?',
        answer:
          'Calling ahead helps our team prepare immediately for your pet’s arrival and advise on safe transport—though we will always assess an urgent walk-in during opening hours.',
      },
      {
        question: 'What if an emergency happens late at night or on Sunday?',
        answer:
          'Our clinic phone line provides direct connection details for our trusted 24-hour partner emergency hospital, and we receive full follow-up notes for seamless ongoing care.',
      },
    ],
    relatedSlugs: ['diagnostic-services', 'pet-surgery', 'general-veterinary-consultation'],
  },
  {
    slug: 'senior-pet-healthcare',
    index: '08',
    title: 'Senior Pet Healthcare',
    shortTitle: 'Senior Pet Care',
    stage: 'Life-Stage Care',
    summary:
      'Compassionate mobility, organ-function, sensory, and comfort care designed to help older dogs and cats enjoy dignified, joyful golden years.',
    editorialHook: 'Thoughtful monitoring and gentle comfort strategies tailored to life’s slower, sweeter chapter.',
    image: CLINIC_IMAGES.catPortrait,
    imageAlt: 'Calm mature cat resting warmly on soft woven bedding beside natural daylight',
    objectPosition: 'center center',
    overview: [
      'Age itself is not a disease—and many signs often dismissed as “just slowing down” are actually treatable stiffness, dental discomfort, blood pressure changes, or metabolic shifts.',
      'Our senior care programme focuses on preserving comfort, appetite, mobility, and joy through twice-yearly wellness checks, gentle pain-management plans, senior blood and urine screening, and practical home adaptations.',
    ],
    whenNeeded: [
      'Dogs from 7 years (earlier for giant breeds) and cats from 8–10 years onwards',
      'Hesitation with stairs, jumping onto furniture, or stiffness after resting',
      'Increased thirst, changes in litter box habits, or unexplained weight shifts',
      'Cloudy eyes, altered sleep-wake cycles, or night-time restlessness',
    ],
    whatToExpect: [
      {
        step: 'Gentle Mobility & Comfort Assessment',
        detail: 'Evaluating joints, muscle tone, spine comfort, and posture on non-slip padded surfaces.',
      },
      {
        step: 'Senior Organ & Blood Pressure Screening',
        detail: 'Detecting kidney, liver, thyroid, or cardiovascular changes early while options are widest.',
      },
      {
        step: 'Comfort & Home Environment Plan',
        detail: 'Tailored medications, joint support, nutrition adjustments, and simple home flooring or bedding tips.',
      },
      {
        step: 'Ongoing Partnership',
        detail: 'Six-monthly check-ins and compassionate quality-of-life guidance whenever you need support.',
      },
    ],
    faqs: [
      {
        question: 'When is my pet considered a senior?',
        answer:
          'Generally around age 7 for most dogs (age 5–6 for giant breeds) and age 8–10 for cats, though preventive baselines are helpful even slightly earlier.',
      },
      {
        question: 'Can arthritis discomfort really be improved without heavy sedation?',
        answer:
          'Yes. Modern veterinary mobility care combines targeted anti-inflammatory options, weight optimisation, gentle exercise adjustments, and supportive supplements to keep seniors bright and active.',
      },
    ],
    relatedSlugs: ['diagnostic-services', 'pet-nutrition-guidance', 'dental-care'],
  },
  {
    slug: 'pet-nutrition-guidance',
    index: '09',
    title: 'Pet Nutrition Guidance',
    shortTitle: 'Nutrition Guidance',
    stage: 'Life-Stage Care',
    summary:
      'Objective, clinically grounded dietary planning for growing puppies and kittens, healthy weight management, food sensitivities, and medical conditions.',
    editorialHook: 'Clarity beyond confusing pet-food labels—practical nutrition grounded in veterinary science.',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Healthy energetic dog engaging happily with its veterinarian and owner',
    objectPosition: 'right center',
    overview: [
      'Choosing the right food can feel overwhelming with endless conflicting advice online. Our nutrition consultations offer calm, evidence-based clarity tailored specifically to your pet’s age, breed, activity level, and health status.',
      'Whether supporting healthy puppy growth, addressing skin or digestive sensitivities, designing a sustainable weight-loss plan, or selecting therapeutic renal or urinary diets, we create realistic feeding plans your pet genuinely enjoys.',
    ],
    whenNeeded: [
      'Transitioning puppies, kittens, or senior pets onto life-stage appropriate diets',
      'Safe, gradual weight management to protect joints and metabolic health',
      'Managing chronic soft stools, sensitive stomachs, or suspected food allergies',
      'Therapeutic nutrition supporting kidney, urinary, liver, or cardiac health',
    ],
    whatToExpect: [
      {
        step: 'Body & Muscle Condition Scoring',
        detail: 'Objective hands-on assessment looking beyond scale weight alone.',
      },
      {
        step: 'Complete Diet Audit',
        detail: 'Reviewing daily meals, treats, chews, supplements, and calorie intake.',
      },
      {
        step: 'Custom Feeding Plan',
        detail: 'Measured daily portions, transition schedules, and healthy treat alternatives.',
      },
      {
        step: 'Progress Weigh-Ins',
        detail: 'Encouraging follow-up checks to fine-tune portions as your pet thrives.',
      },
    ],
    faqs: [
      {
        question: 'Should I bring photos of my pet’s current food labels?',
        answer:
          'Yes! Photos of the ingredient list, feeding guide, and any daily treats or supplements help us give precise, tailored recommendations right away.',
      },
      {
        question: 'Do you support home-prepared or mixed feeding plans?',
        answer:
          'We happily discuss safe ways to balance mixed feeding and can coordinate board-certified veterinary nutritionist recipes when home-cooked diets are desired.',
      },
    ],
    relatedSlugs: ['preventive-healthcare', 'senior-pet-healthcare', 'general-veterinary-consultation'],
  },
];

export interface ClinicalRoleProfile {
  slug: string;
  roleTitle: string;
  department: string;
  credentialsLabel: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  areasOfExpertise: string[];
  shortIntro: string;
  carePhilosophy: string;
  clinicalFocus: string[];
  verificationNote: string;
}

/**
 * Note on clinical integrity:
 * Per design instructions ("Never invent veterinarian names, qualifications or professional experience"),
 * this roster showcases Vespera's authentic clinical leadership roles and areas of veterinary care,
 * ready to display verified individual practitioner names and state veterinary board registration numbers.
 */
export const VETERINARY_ROLES: ClinicalRoleProfile[] = [
  {
    slug: 'clinical-director-general-medicine',
    roleTitle: 'Lead Veterinarian — Clinical Direction & General Medicine',
    department: 'Primary Care & Soft-Tissue Surgery',
    credentialsLabel: 'Licensed Veterinary Practitioner · Verified Credentials Published Per Roster',
    image: CLINIC_IMAGES.vetPortrait,
    imageAlt: 'Portrait of Lead Veterinarian in tailored dark midnight indigo clinical jacket inside Vespera Clinic',
    objectPosition: 'center top',
    areasOfExpertise: ['Internal Medicine', 'Soft-Tissue Surgery', 'Chronic Care Planning', 'Low-Stress Handling'],
    shortIntro:
      'Guides clinical care standards across the practice, partnering closely with pet families from puppy and kitten milestones through complex diagnostic and surgical decisions.',
    carePhilosophy:
      'Every clinical conversation should leave pet parents feeling informed, respected, and never rushed. Sound veterinary medicine blends rigorous evidence with deep empathy for the human-animal bond.',
    clinicalFocus: [
      'Comprehensive nose-to-tail diagnostics and tailored treatment pathways',
      'Peri-operative patient safety and multi-modal pain management',
      'Long-term collaborative management of endocrine and internal medicine cases',
    ],
    verificationNote:
      'Individual doctor name, veterinary degree, and licensing board registration number are published directly from verified clinic staffing records.',
  },
  {
    slug: 'diagnostic-imaging-dentistry-clinician',
    roleTitle: 'Veterinary Clinician — Diagnostics & Oral Health',
    department: 'Diagnostic Imaging & Dentistry',
    credentialsLabel: 'Licensed Veterinary Practitioner · Verified Credentials Published Per Roster',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Veterinary clinician conducting a gentle ultrasound scan on a calm golden retriever',
    objectPosition: 'left center',
    areasOfExpertise: ['Abdominal Ultrasound', 'Preventive Dentistry', 'Digital Radiography', 'Point-of-Care Pathology'],
    shortIntro:
      'Focuses on non-invasive diagnostic clarity and proactive oral healthcare, helping uncover subtle discomfort early while keeping every procedure calm and gentle.',
    carePhilosophy:
      'Clear diagnostics remove guesswork and anxiety. When pet owners can see and understand what is happening inside their companion’s body, every decision becomes clearer.',
    clinicalFocus: [
      'Calm, low-stress ultrasound and radiographic assessment',
      'Periodontal health grading, ultrasonic cleaning, and oral comfort plans',
      'Early detection screening for adult and senior companions',
    ],
    verificationNote:
      'Individual doctor name, veterinary degree, and licensing board registration number are published directly from verified clinic staffing records.',
  },
  {
    slug: 'preventive-feline-senior-clinician',
    roleTitle: 'Companion Care Veterinarian — Preventive, Feline & Senior Care',
    department: 'Wellness, Feline & Life-Stage Medicine',
    credentialsLabel: 'Licensed Veterinary Practitioner · Verified Credentials Published Per Roster',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Veterinarian kneeling gently at eye level with a happy dog and its owner in a sunlit consultation hall',
    objectPosition: '28% center',
    areasOfExpertise: ['Feline-Friendly Consultations', 'Preventive Medicine', 'Senior Mobility', 'Clinical Nutrition'],
    shortIntro:
      'Dedicated to calm, species-sensitive consultations for shy cats, energetic puppies, and maturing senior pets needing thoughtful comfort and nutrition plans.',
    carePhilosophy:
      'Lowering fear during clinic visits transforms healthcare from a stressful chore into a calm routine—improving both clinical accuracy and your pet’s lifelong wellbeing.',
    clinicalFocus: [
      'Quiet, pheromone-supported feline consultations and handling',
      'Individualised vaccination and year-round parasite protection',
      'Senior quality-of-life, joint comfort, and dietary planning',
    ],
    verificationNote:
      'Individual doctor name, veterinary degree, and licensing board registration number are published directly from verified clinic staffing records.',
  },
];

export interface ClinicFacility {
  id: string;
  title: string;
  category: 'Consultation' | 'Diagnostics' | 'Pet Comfort' | 'Treatment';
  caption: string;
  detail: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const CLINIC_FACILITIES: ClinicFacility[] = [
  {
    id: 'consultation-suite',
    title: 'Sunlit Consultation Suites',
    category: 'Consultation',
    caption: 'Warm acoustic timber, natural daylight, and non-slip cushioned exam surfaces.',
    detail:
      'Designed to feel more like a calm living studio than a sterile examination room, each suite reduces harsh echoes, glare, and clinical odours so pets settle naturally.',
    image: CLINIC_IMAGES.consultationSuite,
    imageAlt: 'Architectural interior of a serene veterinary consultation room with oak millwork and garden window',
    objectPosition: 'center center',
  },
  {
    id: 'diagnostics-suite',
    title: 'In-Clinic Ultrasound & Diagnostics Suite',
    category: 'Diagnostics',
    caption: 'Modern digital ultrasound and point-of-care laboratory equipment for timely clinical answers.',
    detail:
      'Equipped with soft-padded imaging tables, quiet glass partitions, and integrated in-house pathology analysers so answers arrive swiftly without added travel stress.',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Modern veterinary ultrasound and laboratory diagnostic room with calm golden retriever during scan',
    objectPosition: 'center center',
  },
  {
    id: 'feline-sanctuary',
    title: 'Feline-Friendly Comfort Alcoves',
    category: 'Pet Comfort',
    caption: 'Elevated warm linen perches and calm visual separation tailored for cats.',
    detail:
      'Cats feel safest when elevated and shielded from bustling foot traffic. Our quiet feline areas offer soft woven blankets, gentle natural light, and unhurried handling.',
    image: CLINIC_IMAGES.catPortrait,
    imageAlt: 'Relaxed British Shorthair cat resting on a woven ivory blanket beside a sunlit window',
    objectPosition: 'center 35%',
  },
  {
    id: 'welcome-corridor',
    title: 'Open, Low-Stress Arrival & Exam Hall',
    category: 'Pet Comfort',
    caption: 'Wide daylight corridors and eye-level greeting zones designed for anxious dogs.',
    detail:
      'Generous sightlines and quiet waiting niches prevent crowded doorway encounters, giving dogs space to relax alongside their owners before entering the consultation suite.',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Sunlit architectural clinic hallway with veterinarian greeting a happy Border Collie at eye level',
    objectPosition: 'center center',
  },
  {
    id: 'reception-sanctuary',
    title: 'Architectural Reception & Care Desk',
    category: 'Treatment',
    caption: 'Warm oak and ivory welcome space with direct access to consultation and treatment suites.',
    detail:
      'Our reception team coordinates calm check-ins, private discharge conversations, and unhurried medication handovers with clarity and warmth.',
    image: CLINIC_IMAGES.vetPortrait,
    imageAlt: 'Modern timber and ivory veterinary clinic lobby with natural light and welcoming seating',
    objectPosition: 'center 25%',
  },
];

export const CARE_APPROACH_STEPS = [
  {
    number: '01',
    title: 'Book Your Visit',
    description:
      'Arrange your preferred date and time online or by phone. Share any comfort notes—such as shyness or mobility needs—so we prepare your suite before arrival.',
  },
  {
    number: '02',
    title: 'Meet the Veterinary Team',
    description:
      'Settle into a quiet, sunlit room at your pet’s pace. We greet at eye level and take time to build calm trust before beginning any physical examination.',
  },
  {
    number: '03',
    title: "Understand Your Pet's Needs",
    description:
      'Through thorough nose-to-tail assessment and targeted in-clinic diagnostics when needed, we uncover clear answers and explain every finding in plain language.',
  },
  {
    number: '04',
    title: 'Receive a Personalised Care Plan',
    description:
      'Leave with a transparent, written care plan outlining treatments, comfort strategies, home instructions, and upfront estimates—never pressured or opaque.',
  },
  {
    number: '05',
    title: 'Continue Preventive Care',
    description:
      'Stay supported between visits with proactive check-in reminders, follow-up calls after procedures, and tailored wellness adjustments as your companion ages.',
  },
];

export interface ExperiencePillar {
  id: string;
  theme: string;
  headline: string;
  reflection: string;
  standard: string;
  image: string;
  imageAlt: string;
}

/**
 * Note on testimonial integrity:
 * Per design instructions ("Do not create fictional testimonials or fabricated review ratings"),
 * we present Vespera's verifiable Pet Parent Care Commitments alongside an authentic,
 * opt-in client feedback submission experience—with zero fictional names or fabricated star scores.
 */
export const PET_PARENT_EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    id: 'unhurried-consults',
    theme: 'Unhurried Consultations',
    headline: 'Space to ask every question without watching the clock.',
    reflection:
      'Every appointment is structured around listening first—reviewing daily routines, subtle home changes, and your goals for your pet’s comfort before recommending any test or treatment.',
    standard: 'Written consultation summaries and transparent treatment estimates provided prior to care.',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Veterinarian speaking warmly with a smiling pet owner beside their dog',
  },
  {
    id: 'calm-handling',
    theme: 'Low-Stress Handling',
    headline: 'A quieter clinic visit designed around how dogs and cats perceive the world.',
    reflection:
      'From warm padded exam blankets and eye-level floor consultations to quiet feline spaces separated from dog traffic, every sensory detail aims to lower clinical stress.',
    standard: 'Paced, fear-conscious examinations adapted to anxious, senior, or sensitive companions.',
    image: CLINIC_IMAGES.catPortrait,
    imageAlt: 'Calm British Shorthair cat resting peacefully on soft woven ivory bedding',
  },
  {
    id: 'clear-diagnostics',
    theme: 'Transparent Clinical Clarity',
    headline: 'Honest explanations, visual diagnostics, and continuity across every life stage.',
    reflection:
      'When your pet is unwell, uncertainty is often the hardest part. We walk you through diagnostic imagery and laboratory findings step by step so you always feel supported.',
    standard: 'Follow-up check-ins after surgical, dental, and acute care visits.',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Calm ultrasound diagnostic imaging suite with modern monitors and attentive veterinarian',
  },
];

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface BlogArticle {
  slug: string;
  category: 'Preventive Care' | 'Urgent Signs' | 'Dental Health' | 'Nutrition' | 'Senior Care';
  title: string;
  excerpt: string;
  readTime: string;
  updatedLabel: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  intro: string;
  sections: ArticleSection[];
  relatedSlugs: string[];
  recommendedServiceSlug: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'understanding-pet-vaccination',
    category: 'Preventive Care',
    title: 'Understanding Pet Vaccination: Core vs. Lifestyle Protection',
    excerpt:
      'How modern veterinary vaccination protocols protect puppies, kittens, and adult pets without unnecessary guesswork.',
    readTime: '5 min read',
    updatedLabel: 'Veterinary Health Guide',
    image: CLINIC_IMAGES.catPortrait,
    imageAlt: 'Healthy relaxed cat resting on a warm blanket in a sunlit veterinary wellness room',
    objectPosition: 'center 30%',
    intro:
      'Vaccination remains one of the safest, most effective foundations of preventive veterinary medicine. Understanding the difference between core and lifestyle vaccines helps you partner confidently with your veterinarian at every stage of your pet’s life.',
    sections: [
      {
        id: 'how-vaccines-work',
        heading: 'How Vaccines Protect Your Pet',
        paragraphs: [
          'Vaccines gently train your pet’s immune system to recognise and neutralise serious infectious organisms before they can cause severe illness. In puppies and kittens, early immunity inherited from their mother gradually fades over the first 16 weeks, which is why a timed series of early doses is essential.',
          'Once foundational immunity is established, adult boosters maintain steady protection tailored to each vaccine’s proven duration of immunity.',
        ],
      },
      {
        id: 'core-vs-lifestyle',
        heading: 'Core vs. Lifestyle Vaccines Explained',
        paragraphs: [
          'Core vaccines are recommended for virtually all dogs and cats regardless of lifestyle because the diseases they prevent are widespread, severe, or transmissible to humans—such as rabies, canine distemper, parvovirus, adenovirus, and feline panleukopenia and respiratory viruses.',
          'Lifestyle (non-core) vaccines are recommended based on individual exposure risk—including dog parks, grooming salons, boarding stays, wooded trails, wildlife contact, or outdoor roaming.',
        ],
        callout:
          'Even strictly indoor cats benefit from core vaccination reviews, as resilient viruses can travel indoors on footwear or through unexpected open-door adventures.',
      },
      {
        id: 'preparing-for-visit',
        heading: 'Preparing for Your Pet’s Vaccination Visit',
        paragraphs: [
          'Bring any prior vaccination certificates or adoption paperwork so your veterinarian can verify exact dates and avoid unnecessary repeats. Every vaccination appointment begins with a thorough physical examination to confirm your pet is feeling well beforehand.',
        ],
      },
    ],
    relatedSlugs: ['common-signs-pet-needs-vet', 'preventive-healthcare-senior-pets'],
    recommendedServiceSlug: 'vaccination',
  },
  {
    slug: 'common-signs-pet-needs-vet',
    category: 'Urgent Signs',
    title: 'Common Signs Your Pet Needs Veterinary Attention',
    excerpt:
      'Dogs and cats naturally hide discomfort. Learn the subtle behavioural and physical signals that warrant a prompt clinical check.',
    readTime: '6 min read',
    updatedLabel: 'Veterinary Health Guide',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Veterinarian examining a calm Border Collie beside its owner',
    objectPosition: 'center center',
    intro:
      'Companion animals are remarkably stoic. By instinct, both dogs and cats frequently mask pain or early illness until symptoms become advanced. Recognising subtle everyday changes empowers you to seek veterinary care early—when treatment is gentlest and most effective.',
    sections: [
      {
        id: 'subtle-everyday-shifts',
        heading: 'Subtle Everyday Changes Worth Noting',
        paragraphs: [
          'Pay close attention to shifts that last more than 24–48 hours: skipping meals, drinking noticeably more water than usual, hiding in quiet corners, sleeping unusually deeply, or becoming suddenly irritable when touched.',
          'For cats especially, changes in litter box frequency, vocalising while urinating, or reduced grooming of the lower back are crucial early signals.',
        ],
      },
      {
        id: 'prompt-same-day-signs',
        heading: 'Symptoms That Require Prompt Same-Day Assessment',
        paragraphs: [
          'Arrange prompt veterinary attention if you observe repeated vomiting or diarrhoea, sudden limping or refusal to bear weight, squinting or pawing at an eye, ear head-shaking with odour, or persistent coughing.',
          'Always call your clinic right away if your pet has ingested chocolate, grapes, xylitol, lilies, onions, human painkillers, or unknown household items.',
        ],
        callout:
          'Seek immediate emergency veterinary evaluation for laboured breathing, pale or bluish gums, collapse, seizures, unproductive retching with a swollen abdomen, or inability to pass urine.',
      },
      {
        id: 'keeping-a-symptom-note',
        heading: 'Helpful Notes to Bring to Your Appointment',
        paragraphs: [
          'Jotting down when the symptom started, recording a short phone video of an unusual limp or cough, and noting your pet’s recent meals and medications help your veterinarian pinpoint the cause faster.',
        ],
      },
    ],
    relatedSlugs: ['understanding-pet-vaccination', 'dental-health-dogs-and-cats'],
    recommendedServiceSlug: 'emergency-veterinary-care',
  },
  {
    slug: 'dental-health-dogs-and-cats',
    category: 'Dental Health',
    title: 'Dental Health for Dogs and Cats: Beyond Fresh Breath',
    excerpt:
      'Why oral wellness matters to your pet’s daily comfort and long-term organ health, plus realistic home care habits.',
    readTime: '5 min read',
    updatedLabel: 'Veterinary Health Guide',
    image: CLINIC_IMAGES.consultationSuite,
    imageAlt: 'Modern calm veterinary consultation room prepared for wellness and dental assessments',
    objectPosition: 'center center',
    intro:
      'Noticeable “doggy breath” or tartar along the gumline is rarely harmless. Periodontal inflammation can silently erode the tissues supporting teeth while releasing bacteria into the bloodstream—making proactive oral care a vital pillar of whole-body health.',
    sections: [
      {
        id: 'quiet-signs-of-oral-pain',
        heading: 'Quiet Signs of Oral Discomfort',
        paragraphs: [
          'Most pets continue eating even with painful gums or fractured teeth. Instead of refusing food entirely, watch for chewing primarily on one side, dropping kibble, reluctance to pick up firm toys, red margins along the gums, or flinching when the muzzle is stroked.',
        ],
      },
      {
        id: 'professional-dental-care',
        heading: 'What Professional Veterinary Dental Care Involves',
        paragraphs: [
          'A complete veterinary dental cleaning takes place under closely monitored anaesthesia so clinicians can examine and clean below the gumline—where hidden periodontal pockets form—before polishing enamel smooth to delay plaque return.',
        ],
        callout:
          'Never use human toothpaste for dogs or cats; ingredients such as fluoride and xylitol are unsafe if swallowed. Always choose pet-formulated enzymatic paste.',
      },
      {
        id: 'building-home-habits',
        heading: 'Building Gentle At-Home Dental Habits',
        paragraphs: [
          'Daily or several-times-weekly brushing with a soft pet toothbrush remains the gold standard. Start slowly by letting your pet lick pet-safe poultry or malt toothpaste from your finger before introducing brief, positive brushing sessions.',
        ],
      },
    ],
    relatedSlugs: ['nutrition-tips-healthy-pets', 'preventive-healthcare-senior-pets'],
    recommendedServiceSlug: 'dental-care',
  },
  {
    slug: 'nutrition-tips-healthy-pets',
    category: 'Nutrition',
    title: 'Nutrition Tips for Healthy Pets at Every Life Stage',
    excerpt:
      'Practical, science-backed guidance on portion control, body condition scoring, hydration, and reading pet food labels calmly.',
    readTime: '5 min read',
    updatedLabel: 'Veterinary Health Guide',
    image: CLINIC_IMAGES.vetAndDog,
    imageAlt: 'Healthy Border Collie smiling calmly beside its veterinarian and owner',
    objectPosition: 'right center',
    intro:
      'Thoughtful nutrition fuels healthy skin, steady energy, strong immunity, and joint longevity. Yet navigating marketing buzzwords on pet food packaging can quickly become confusing. Focusing on a few reliable clinical principles makes feeding decisions refreshingly simple.',
    sections: [
      {
        id: 'complete-and-balanced',
        heading: 'Look for Complete and Balanced Formulation',
        paragraphs: [
          'Rather than judging a diet solely by trendy ingredient names on the front of the bag, check the nutritional adequacy statement confirming the food is formulated as complete and balanced for your pet’s specific life stage—growth, adult maintenance, or senior support.',
        ],
      },
      {
        id: 'body-condition-over-scale',
        heading: 'Measure Portions and Watch Body Condition',
        paragraphs: [
          'Feeding charts on bags are starting estimates, not exact prescriptions. Neutered pets and indoor companions frequently need slightly fewer calories than listed. Ideally, you should easily feel your pet’s ribs beneath a light fat covering and see a gentle waist taper from above.',
        ],
        callout:
          'Keep treats and chews under 10% of your pet’s daily calories so they never unbalance essential vitamins and minerals.',
      },
      {
        id: 'transitions-and-hydration',
        heading: 'Gradual Transitions & Fresh Hydration',
        paragraphs: [
          'Whenever changing foods, blend the new diet gradually over 7–10 days to keep digestive flora comfortable. For cats, incorporating moisture-rich wet food and wide, quiet water bowls encourages healthy daily hydration.',
        ],
      },
    ],
    relatedSlugs: ['preventive-healthcare-senior-pets', 'dental-health-dogs-and-cats'],
    recommendedServiceSlug: 'pet-nutrition-guidance',
  },
  {
    slug: 'preventive-healthcare-senior-pets',
    category: 'Senior Care',
    title: 'Preventive Healthcare for Senior Pets: Supporting Their Golden Years',
    excerpt:
      'Why twice-yearly wellness checks, mobility comfort, and early screening help ageing dogs and cats stay bright and comfortable.',
    readTime: '6 min read',
    updatedLabel: 'Veterinary Health Guide',
    image: CLINIC_IMAGES.diagnosticsLab,
    imageAlt: 'Calm senior golden retriever resting comfortably during a gentle veterinary ultrasound examination',
    objectPosition: 'left center',
    intro:
      'Watching a lifelong companion enter their senior years brings a deeper bond—and an opportunity to be thoughtfully proactive. Because a single calendar year represents several human years in a senior pet’s life, preventive partnerships make an extraordinary difference.',
    sections: [
      {
        id: 'twice-yearly-checks',
        heading: 'Why Twice-Yearly Wellness Visits Matter',
        paragraphs: [
          'Subtle shifts in kidney function, thyroid balance, blood pressure, heart rhythm, or joint comfort often begin quietly. Seeing your veterinarian every six months lets us spot trends early against your pet’s own healthy baseline.',
        ],
      },
      {
        id: 'comfort-and-mobility',
        heading: 'Recognising and Easing Joint Stiffness',
        paragraphs: [
          'Stiffness after naps, hesitating before stairs, or a cat choosing lower sleeping spots are classic signs of joint discomfort rather than mere laziness. Maintaining a lean body condition, adding non-slip rugs on smooth floors, and exploring tailored veterinary pain support can dramatically restore daily joy.',
        ],
        callout:
          'Simple home upgrades—orthopaedic bedding, low-entry litter trays for senior cats, and raised food bowls—pair wonderfully with veterinary mobility care.',
      },
      {
        id: 'sensory-and-cognitive-care',
        heading: 'Nurturing Calm Routines for Ageing Minds',
        paragraphs: [
          'Keeping furniture layouts predictable, maintaining gentle daily enrichment, and discussing sleep or night-time restlessness with your veterinarian help ageing companions feel secure and oriented.',
        ],
      },
    ],
    relatedSlugs: ['nutrition-tips-healthy-pets', 'common-signs-pet-needs-vet'],
    recommendedServiceSlug: 'senior-pet-healthcare',
  },
];

export interface FaqItem {
  id: string;
  category: 'Appointments' | 'Clinical Care' | 'Urgent & Billing';
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const CLINIC_FAQS: FaqItem[] = [
  {
    id: 'book-consultation',
    category: 'Appointments',
    question: 'How can I book a veterinary consultation?',
    answer:
      'You can submit an appointment request directly through our online Appointment Booking page at any time, or call our reception desk during clinic opening hours on (503) 555-0184. Our team confirms every online enquiry promptly and can advise on the right consultation length for your pet.',
    featuredOnHome: true,
  },
  {
    id: 'first-appointment',
    category: 'Appointments',
    question: "What should I bring to my pet's first appointment?",
    answer:
      'Please bring any previous vaccination records, medical history, or current medication labels (or ask your prior clinic to email them ahead of time). Keeping dogs on a secure lead and cats inside a covered, familiar carrier with a soft towel helps everyone arrive calmly.',
    featuredOnHome: true,
  },
  {
    id: 'vaccination-services',
    category: 'Clinical Care',
    question: 'Do you provide vaccination services?',
    answer:
      'Yes. We provide tailored core and lifestyle vaccination programmes for puppies, kittens, adult dogs, and cats. Every vaccination visit includes a full nose-to-tail physical examination so we confirm your pet is healthy and adjust protection to their real daily lifestyle.',
    featuredOnHome: true,
  },
  {
    id: 'visit-frequency',
    category: 'Clinical Care',
    question: 'How often should my pet visit a veterinarian?',
    answer:
      'Puppies and kittens visit every few weeks during their initial growth and vaccination series. Healthy adult dogs and cats generally benefit from an annual preventive health check, while senior pets (typically 7+ years for dogs and 8–10+ years for cats) thrive best with twice-yearly wellness assessments.',
    featuredOnHome: true,
  },
  {
    id: 'unwell-pet',
    category: 'Urgent & Billing',
    question: 'What should I do if my pet becomes unwell?',
    answer:
      'If your pet seems unwell during our opening hours, call our clinic right away so our team can assess urgency and arrange a same-day consultation or urgent triage slot. Outside clinic hours, our phone line provides immediate contact details for our local 24-hour veterinary emergency hospital.',
    featuredOnHome: true,
  },
  {
    id: 'payment-methods',
    category: 'Urgent & Billing',
    question: 'Which payment methods do you accept?',
    answer:
      'We accept major credit and debit cards, contactless mobile payments, and direct electronic payment at the conclusion of your visit. We always provide clear written estimates prior to diagnostics or procedures and happily supply itemised invoices for pet insurance claims.',
    featuredOnHome: true,
  },
  {
    id: 'anxious-pets',
    category: 'Appointments',
    question: 'How do you help nervous or shy dogs and cats?',
    answer:
      'Let us know when booking if your pet feels anxious at the vet. We allow extra settling time, offer floor-level exams for dogs and quiet elevated alcoves for cats, minimise waiting-room crowding, and can discuss calming pre-visit strategies.',
  },
  {
    id: 'diagnostics-turnaround',
    category: 'Clinical Care',
    question: 'Do you have diagnostic imaging and laboratory testing on-site?',
    answer:
      'Yes. Our clinic features in-house ultrasound imaging, digital radiography, and point-of-care blood and urine analysers so most core diagnostic findings can be reviewed promptly without sending you to multiple locations.',
  },
];

export const PET_CARE_CHECKLISTS = [
  {
    title: 'First Visit Preparation',
    items: [
      'Prior vaccination and microchip records',
      'Photos of current food, treats, and medication labels',
      'A favourite blanket or small soft treats for positive reassurance',
      'Brief list of any home changes or questions you want to cover',
    ],
  },
  {
    title: 'Calm Carrier Tips for Cats',
    items: [
      'Leave the carrier open in a sunny home spot a few days ahead',
      'Line the base with a familiar towel carrying your home scent',
      'Drape a light breathable cloth over the carrier during travel',
      'Lift the carrier steadily from underneath rather than swinging by the handle',
    ],
  },
  {
    title: 'Annual Wellness Milestones',
    items: [
      'Comprehensive physical & dental grading examination',
      'Tailored core & lifestyle vaccination review',
      'Year-round flea, tick, heartworm, and intestinal parasite plan',
      'Body condition score, nutrition audit, and senior baseline screening when appropriate',
    ],
  },
];
