/* ──────────────────────────────────────────────────────────────
   All editable content for the website lives in this file.
   Change text here and every page updates.
   ────────────────────────────────────────────────────────────── */

export const SITE = {
  name: "Dr Avinash Nalluri",
  title: "Dr Avinash Nalluri | Best ENT Specialist in Hyderabad",
  tagline: "Consultant ENT, Head & Neck, Snoring & Skull Base Surgeon",
  description:
    "Dr Avinash Nalluri is an ENT Specialist and Head & Neck Surgeon in Hyderabad with 10+ years of experience treating sinus, tonsil, throat, ear, nose, vertigo and snoring problems.",
  url: "https://dravinashent.com",
  phone: "+91 79936 42525",
  phoneHref: "tel:+917993642525",
  whatsapp: "917993642525",
  reviewsUrl: "https://share.google/hKMXb6kxaCpI6TZBS",
  years: "10+",
};

export const LOCATIONS = [
  {
    id: "chanda-nagar",
    name: "Chanda Nagar Clinic",
    area: "Chanda Nagar, Hyderabad",
    address: "Sy No - 360, No - 5, 4 - 12-16, NH 65, Gangaram, Chanda Nagar, Hyderabad, Telangana 500050",
    directions: "https://www.google.com/maps/search/?api=1&query=17.4946856,78.3217",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.268628560814!2d78.32169999999999!3d17.4946856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb929154b3c47b%3A0x9e56459887f55e90!2sPRK%20Hospitals!5e0!3m2!1sen!2sin!4v1760031265756!5m2!1sen!2sin",
  },
  {
    id: "miyapur",
    name: "TX Hospitals, Hafeezpet",
    area: "Miyapur / Hafeezpet, Hyderabad",
    address:
      "TX Hospitals, Pillar No A 600, Plot 65 & 66, Miyapur Cross Road, Mathrusree Nagar, Hafeezpet, Hyderabad, Telangana 500059",
    directions: "https://maps.app.goo.gl/Rv4Y8Df16ukV522d9",
    embed: "",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Doctor", href: "/about-doctor" },
  { label: "Our Services", href: "/our-services", dropdown: true },
  { label: "Doctor Talks", href: "/doctor-talks" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact-us" },
];

/* ───────────────────────── Services ───────────────────────── */

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: string; // key in components/ServiceIcon.tsx
  gradient: string; // tailwind gradient classes (kept literal so Tailwind can see them)
  image?: string; // optional photo, e.g. "/images/services/sinus.jpg" (file in public/images/services/)
  keywords: string;
  overview: string;
  symptoms: string[];
  care: string[];
  seeDoctor: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "sinus",
    title: "Sinus",
    short: "Blocked nose, facial pressure and recurring sinus infections.",
    icon: "droplets",
    gradient: "from-brand-500 to-brand-800",
    image: "/images/services/sinus.jpg",
    keywords: "sinusitis nose block headache facial pain fess polyps",
    overview:
      "Sinusitis happens when the lining of the sinuses becomes swollen or infected. It can start after a cold or an allergy flare-up and, if left untreated, may turn into a long-lasting problem that affects sleep, smell and daily comfort.",
    symptoms: [
      "Blocked or runny nose",
      "Pressure or pain around the cheeks, eyes and forehead",
      "Thick yellow or green discharge, post-nasal drip",
      "Reduced sense of smell",
      "Headache, tiredness and bad breath",
    ],
    care: [
      "Detailed examination and nasal endoscopy to see the exact cause",
      "Medical treatment, nasal sprays and irrigation guidance",
      "Allergy and trigger control to prevent recurrence",
      "Endoscopic sinus surgery for chronic cases that do not settle with medicines",
    ],
    seeDoctor: [
      "Symptoms lasting more than 10 days",
      "Sinus infections that keep coming back",
      "Swelling around the eyes or high fever",
    ],
  },
  {
    slug: "tonsillitis",
    title: "Tonsillitis",
    short: "Painful, swollen tonsils and repeated throat infections.",
    icon: "thermo",
    gradient: "from-accent-400 to-accent-600",
    image: "/images/services/tonsillitis.jpg",
    keywords: "tonsils sore throat fever swallowing pain tonsillectomy children",
    overview:
      "Tonsillitis is an infection or inflammation of the tonsils at the back of the throat. It is common in children and young adults, and most episodes settle with the right treatment. Repeated attacks, however, deserve a proper evaluation.",
    symptoms: [
      "Severe sore throat and pain while swallowing",
      "Red, swollen tonsils, sometimes with white patches",
      "Fever, chills and body ache",
      "Bad breath and tender neck glands",
    ],
    care: [
      "Throat examination and assessment of how often infections occur",
      "Appropriate medicines and supportive care",
      "Advice on hydration, diet and hygiene",
      "Tonsillectomy when infections are frequent or cause complications",
    ],
    seeDoctor: [
      "Repeated sore throats in a year",
      "Difficulty swallowing or breathing",
      "A throat infection with a very high fever",
    ],
  },
  {
    slug: "throat-problems",
    title: "Throat Problems",
    short: "Hoarseness, persistent cough, throat pain and swallowing issues.",
    icon: "mic",
    gradient: "from-plum-500 to-plum-700",
    image: "/images/services/throat-problems.jpg",
    keywords: "hoarse voice cough swallowing reflux lump throat pain laryngitis",
    overview:
      "Throat problems range from simple irritation to conditions that affect your voice, swallowing and breathing. Symptoms that last longer than a few weeks should always be examined so that the cause is identified early.",
    symptoms: [
      "Hoarseness or change in voice",
      "Persistent throat pain, irritation or cough",
      "Feeling of a lump in the throat",
      "Difficulty or pain while swallowing",
      "Throat clearing linked to acid reflux",
    ],
    care: [
      "Careful throat and voice-box examination",
      "Treatment of infection, reflux and inflammation",
      "Voice care and lifestyle guidance",
      "Further tests or surgery where a structural cause is found",
    ],
    seeDoctor: [
      "Hoarseness lasting more than 2–3 weeks",
      "Difficulty swallowing",
      "A lump in the neck or throat",
    ],
  },
  {
    slug: "ear-pain-discharge",
    title: "Ear Pain & Discharge",
    short: "Earache, ear infections, discharge and hearing concerns.",
    icon: "ear",
    gradient: "from-accent-500 to-plum-500",
    image: "/images/services/ear-pain-discharge.jpg",
    keywords: "ear ache infection otitis hearing loss wax perforation eardrum tinnitus",
    overview:
      "Ear pain and discharge are often signs of an infection in the outer or middle ear. Children are especially prone to them. Early treatment protects hearing and prevents the infection from spreading or becoming chronic.",
    symptoms: [
      "Pain inside or around the ear",
      "Fluid, pus or blood coming from the ear",
      "Blocked feeling or reduced hearing",
      "Ringing in the ear (tinnitus)",
      "Itching, swelling or fever in children",
    ],
    care: [
      "Ear examination under magnification and safe ear cleaning",
      "Treatment for infections and wax problems",
      "Hearing assessment where needed",
      "Surgical repair for eardrum or middle-ear problems when required",
    ],
    seeDoctor: [
      "Ear discharge that does not stop",
      "Sudden hearing loss",
      "Earache in a child that lasts more than a day or two",
    ],
  },
  {
    slug: "nasal-allergy",
    title: "Nasal Allergy",
    short: "Constant sneezing, itchy nose and seasonal or dust allergies.",
    icon: "flower",
    gradient: "from-brand-400 to-brand-700",
    image: "/images/services/nasal-allergy.jpg",
    keywords: "allergic rhinitis sneezing dust pollen runny nose itching",
    overview:
      "Allergic rhinitis is the body's over-reaction to triggers such as dust, pollen, smoke or pets. It can affect sleep, concentration and quality of life, and it often goes hand-in-hand with sinus problems.",
    symptoms: [
      "Repeated sneezing, especially in the morning",
      "Clear, watery nasal discharge",
      "Itchy nose, eyes and throat",
      "Nasal blockage and post-nasal drip",
    ],
    care: [
      "Identifying and reducing your triggers",
      "Antihistamines, nasal sprays and long-term control plans",
      "Nasal care routines that you can follow at home",
      "Treating related sinus or septum problems if they are present",
    ],
    seeDoctor: [
      "Symptoms that disturb sleep or work",
      "Medicines that no longer help",
      "Allergy together with frequent sinus infections",
    ],
  },
  {
    slug: "vertigo",
    title: "Vertigo",
    short: "Spinning sensation, dizziness and balance problems.",
    icon: "spin",
    gradient: "from-plum-400 to-brand-700",
    image: "/images/services/vertigo.jpg",
    keywords: "dizziness balance bppv spinning giddiness vestibular meniere",
    overview:
      "Vertigo is the feeling that you or the room is spinning. In many people it comes from the inner ear — the organ that controls balance — and can often be treated very effectively once the exact cause is identified.",
    symptoms: [
      "Spinning sensation, often triggered by turning the head or bed",
      "Nausea or vomiting with dizziness",
      "Unsteadiness while walking",
      "Ringing or fullness in the ear",
    ],
    care: [
      "Detailed history, ear examination and balance tests",
      "Positional manoeuvres (such as the Epley manoeuvre) for BPPV",
      "Medicines and vestibular exercises",
      "Identifying and treating underlying inner-ear causes",
    ],
    seeDoctor: [
      "Vertigo with severe headache, weakness or difficulty speaking – seek emergency care",
      "Repeated episodes of dizziness",
      "Hearing loss together with vertigo",
    ],
  },
  {
    slug: "snoring",
    title: "Snoring",
    short: "Loud snoring, disturbed sleep and sleep apnoea concerns.",
    icon: "moon",
    gradient: "from-accent-400 to-accent-700",
    image: "/images/services/snoring.jpg",
    keywords: "sleep apnea osa night breathing tired daytime sleepiness",
    overview:
      "Occasional snoring is common, but loud, habitual snoring may signal a blockage in the nose or throat or obstructive sleep apnoea. Treating it improves sleep quality, energy levels and long-term health.",
    symptoms: [
      "Loud snoring that disturbs others",
      "Pauses in breathing, choking or gasping during sleep",
      "Waking with a dry mouth or headache",
      "Daytime sleepiness and poor concentration",
    ],
    care: [
      "Evaluation of the nose, palate and throat to find where the airway narrows",
      "Sleep study referral when sleep apnoea is suspected",
      "Lifestyle, weight and sleeping-position guidance",
      "Surgical correction of nasal or throat obstruction when appropriate",
    ],
    seeDoctor: [
      "Snoring with breathing pauses at night",
      "Excessive tiredness during the day",
      "Snoring that has become louder over time",
    ],
  },
  {
    slug: "deviated-nasal-septum",
    title: "Deviated Nasal Septum",
    short: "A crooked nasal wall causing one-sided blockage.",
    icon: "ruler",
    gradient: "from-brand-600 to-plum-600",
    image: "/images/services/deviated-nasal-septum.jpg",
    keywords: "septoplasty septum blocked nose crooked bleeding snoring",
    overview:
      "The septum is the wall that divides the two sides of the nose. When it is bent, one side may stay blocked, leading to poor breathing, recurrent sinus problems, nosebleeds or snoring.",
    symptoms: [
      "Persistent blockage on one side of the nose",
      "Frequent sinus infections",
      "Nosebleeds or dryness inside the nose",
      "Noisy breathing or snoring during sleep",
    ],
    care: [
      "Nasal examination and endoscopy to confirm the deviation",
      "Medical treatment for associated allergy or sinus disease",
      "Septoplasty to straighten the septum and restore airflow",
      "Clear aftercare guidance for a comfortable recovery",
    ],
    seeDoctor: [
      "A nose that is blocked most of the time",
      "Medicines giving only temporary relief",
      "Breathing difficulty during exercise or sleep",
    ],
  },
  {
    slug: "head-and-neck-surgery",
    title: "Head and Neck Surgery",
    short: "Evaluation and surgery for lumps, thyroid and throat conditions.",
    icon: "scissors",
    gradient: "from-plum-500 to-accent-500",
    image: "/images/services/head-and-neck-surgery.jpg",
    keywords: "neck lump thyroid salivary gland tumour cancer biopsy surgery skull base",
    overview:
      "Head and neck surgery covers conditions of the throat, voice box, thyroid, salivary glands and neck. Dr Avinash's training as a Head & Neck and Skull Base surgeon allows complex problems to be assessed and treated under one roof.",
    symptoms: [
      "A lump or swelling in the neck",
      "Persistent ulcer or white/red patch in the mouth or throat",
      "Long-standing hoarseness or difficulty swallowing",
      "Swelling of the thyroid or salivary glands",
    ],
    care: [
      "Thorough clinical examination and imaging or biopsy where required",
      "Clear explanation of the diagnosis and every treatment option",
      "Surgical treatment planned around the individual patient",
      "Coordination with other specialists when a team approach is needed",
    ],
    seeDoctor: [
      "A neck lump that lasts more than 2–3 weeks",
      "A mouth or throat ulcer that does not heal",
      "Unexplained weight loss with throat symptoms",
    ],
  },
  {
    slug: "rhinoplasty",
    title: "Rhinoplasty",
    short: "Nose reshaping for appearance and for better breathing.",
    icon: "sparkles",
    gradient: "from-accent-300 to-plum-500",
    image: "/images/services/rhinoplasty.jpg",
    keywords: "nose job cosmetic reshaping functional septorhinoplasty",
    overview:
      "Rhinoplasty reshapes the nose to improve its appearance, its function, or both. Because the nose affects breathing as well as facial harmony, the plan is built around what is safe, natural and right for you.",
    symptoms: [
      "Dissatisfaction with the shape or size of the nose",
      "Bump, crooked nose or drooping tip",
      "Breathing difficulty after an injury",
      "Previous nose surgery that needs correction",
    ],
    care: [
      "Detailed consultation about your goals and realistic outcomes",
      "Assessment of both the appearance and the airway",
      "Functional and cosmetic surgery planned together when needed",
      "Step-by-step guidance on recovery and follow-up",
    ],
    seeDoctor: [
      "You want to change the shape of your nose",
      "Breathing difficulty after nasal trauma",
      "You are considering revision surgery",
    ],
  },
];

/* ───────────────────────── Testimonials ───────────────────────── */

/* Google reviews. Paste each new review as { name, text } (add rating: 4 if it is not 5 stars). */
export const TESTIMONIALS: { name: string; text: string; rating?: number }[] = [
  {
    name: "Monika Kolluri",
    text: "I had a great experience with my ENT visit. The doctor was very kind and approachable, which immediately made me feel comfortable. He was excellent at explaining everything clearly and made sure I understood my condition well. He quickly identified the problem and guided me on the right treatment. Overall, very professional and reassuring highly recommended.",
  },
  {
    name: "Anoop Kumar",
    text: "I am extremely satisfied with the treatment I received for my ENT problem. Doctor, provided a clear diagnosis and explained the condition in detail, which immediately gave me confidence in the treatment plan. The prescribed medication and care instructions worked effectively, and I noticed significant improvement within a short period.",
  },
  {
    name: "Aravind Reddy",
    text: "Good doctor for ENT and observed the problem and providing proper solution. We have visited last month for my son ear pain and now it's almost cured.",
  },
];

/* ───────────────────────── GALLERY ───────────────────────── */
/* Add / remove photos here. Files live in public/images/gallery/.
   `position` controls which part of the photo stays visible when it is cropped. */

export const GALLERY = [
  { src: "/images/gallery/surgery-1.jpg", alt: "Dr Avinash performing endoscopic surgery in the operating theatre", caption: "Endoscopic surgery", position: "50% 40%" },
  { src: "/images/gallery/with-baby.jpg", alt: "Dr Avinash with a young patient at the clinic", caption: "Gentle care for little ones", position: "30% 30%" },
  { src: "/images/gallery/surgery-2.jpg", alt: "Dr Avinash and the surgical team during a nasal endoscopy", caption: "Precision with the surgical team", position: "30% 50%" },
  { src: "/images/gallery/award.jpg", alt: "Dr Avinash receiving an award at a community event", caption: "Honoured by the community", position: "40% 50%" },
  { src: "/images/gallery/surgery-3.jpg", alt: "Dr Avinash and a colleague during an endoscopic procedure", caption: "Teamwork in the OT", position: "50% 40%" },
  { src: "/images/gallery/with-child.jpg", alt: "A smiling young patient with Dr Avinash in the consulting room", caption: "Happy patients, happy doctor", position: "50% 30%" },
];

/* ───────────────────────── FAQ ───────────────────────── */

export const FAQS = [
  {
    q: "Who is the best ENT specialist in Hyderabad?",
    a: "Dr Avinash Nalluri is a Consultant ENT, Head & Neck, Snoring and Skull Base Surgeon with over 10 years of experience, seeing patients at two locations in Hyderabad – Chanda Nagar and Hafeezpet (Miyapur). Patients appreciate his clear explanations and calm, approachable style.",
  },
  {
    q: "What conditions does Dr Avinash treat?",
    a: "Sinus infections, tonsillitis, throat disorders, ear pain and discharge, nasal allergies, vertigo, snoring, deviated nasal septum, head and neck conditions, and rhinoplasty. If you are not sure which problem you have, book a consultation and the doctor will guide you.",
  },
  {
    q: "How can I book an appointment?",
    a: "Use the Book Appointment page to send your preferred date and location on WhatsApp, or call +91 79936 42525 directly. Our team will confirm the slot with you.",
  },
  {
    q: "Where are the clinics located?",
    a: "Chanda Nagar: Sy No - 360, No - 5, 4 - 12-16, NH 65, Gangaram, Chanda Nagar, Hyderabad 500050. Hafeezpet: TX Hospitals, Pillar No A 600, Plot 65 & 66, Miyapur Cross Road, Mathrusree Nagar, Hafeezpet, Hyderabad 500059.",
  },
  {
    q: "When should I see an ENT specialist?",
    a: "See an ENT doctor if you have a blocked nose or sinus symptoms lasting more than 10 days, repeated throat infections, ear pain or discharge, hoarseness for more than 2–3 weeks, dizziness, loud snoring, or a lump in the neck.",
  },
  {
    q: "Can I bring my child for ear, nose or throat problems?",
    a: "Yes. Families visit for common childhood concerns such as ear pain and throat infections. For specific questions about your child's age or condition, please call the clinic before you come.",
  },
  {
    q: "Is surgery always needed?",
    a: "No. Many ENT conditions respond very well to medicines, allergy control and simple procedures. Surgery is advised only when it is clearly the best option, and the doctor will explain the benefits and alternatives before you decide.",
  },
];

export const PROMISES = [
  {
    n: 1,
    title: "Clear Diagnosis",
    text: "Every consultation starts with careful listening and examination, so you leave knowing exactly what the problem is – in simple words.",
    icon: "stethoscope",
    tone: "brand",
  },
  {
    n: 2,
    title: "Right Treatment, No Pressure",
    text: "Medicines first where they work, surgery only where it is truly needed. You will always understand your options before deciding.",
    icon: "shield",
    tone: "accent",
  },
  {
    n: 3,
    title: "Comfort & Follow-up",
    text: "A kind, approachable doctor and clear care instructions – so you recover comfortably and know whom to call if you have questions.",
    icon: "heart",
    tone: "plum",
  },
];

export const TECHNIQUES: { title: string; text: string; icon: string; gradient: string; image?: string }[] = [
  {
    title: "Advanced Diagnostics",
    text: "Nasal and throat endoscopy and careful examination help find the exact cause of your symptoms.",
    icon: "scan",
    gradient: "from-brand-500 to-brand-800",
    image: "/images/techniques/advanced-diagnostics.jpg",
  },
  {
    title: "Minimally Invasive Care",
    text: "Endoscopic techniques that aim for less discomfort, quicker recovery and a faster return to normal life.",
    icon: "wind",
    gradient: "from-accent-400 to-accent-600",
    image: "/images/techniques/minimally-invasive.jpg",
  },
  {
    title: "Head & Neck Surgery",
    text: "Experienced evaluation and surgery for neck, thyroid, throat and skull base conditions.",
    icon: "scissors",
    gradient: "from-plum-500 to-plum-700",
    image: "/images/techniques/head-neck-surgery.jpg",
  },
  {
    title: "Sleep & Snoring Care",
    text: "Assessment of the nose and airway, and guidance on sleep studies, to treat snoring at its source.",
    icon: "moon",
    gradient: "from-brand-400 to-plum-500",
    image: "/images/techniques/sleep-snoring.jpg",
  },
];

export const STEPS = [
  {
    title: "Book your visit",
    text: "Choose a clinic and a convenient time on WhatsApp or by phone.",
    icon: "calendar",
  },
  {
    title: "Meet Dr Avinash",
    text: "A thorough examination and a clear explanation of what is wrong.",
    icon: "user",
  },
  {
    title: "Treat & recover",
    text: "A treatment plan tailored to you, with follow-up support until you feel better.",
    icon: "heart",
  },
];

/** Add YouTube video IDs here and the Doctor Talks page will show them automatically. */
export const TALKS: { id: string; title: string }[] = [];

/** Add blog posts here and the Blog page will list them automatically. */
export const POSTS: { slug: string; title: string; excerpt: string; date: string }[] = [];
