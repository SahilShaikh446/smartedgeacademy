export interface LocalAreaConfig {
  slug: string
  areaName: string
  shortLabel: string
  pinCode: string
  headline: string
  seoTitle: string
  seoDescription: string
  travelTime: string
  distance: string
  commuteMode: string
  landmarks: string[]
  routeSteps: string[]
  localDemandSummary: string
  topCourses: {
    slug: string
    title: string
    duration: string
    fee: string
  }[]
  faqs: {
    question: string
    answer: string
  }[]
}

export const LOCAL_AREAS: LocalAreaConfig[] = [
  {
    slug: "gauripada-bhiwandi-421305",
    areaName: "Gauripada & Bhiwandi East (421305)",
    shortLabel: "Gauripada (421305)",
    pinCode: "421305",
    headline: "Best IT, AI & Computer Classes in Gauripada, Bhiwandi 421305",
    seoTitle:
      "IT & AI Classes in Gauripada Bhiwandi (421305) | SmartEdge",
    seoDescription:
      "Walking-distance AC computer labs at Laxmi Ajit Complex, Gauripada (421305). Practical IT, Python, Java, Digital Marketing & AI batches from ₹5,000.",
    travelTime: "2–5 Mins Walk",
    distance: "0.2 km (Campus Located Here)",
    commuteMode: "Walkable from Shiv Mandir, Curewell Pharmacy & Samad Nagar",
    landmarks: [
      "Shiv Mandir (Gauripada)",
      "Curewell Pharmacy (Opposite Campus)",
      "Laxmi Ajit Complex, Mubeen Master Rd",
      "Gauripada Main Road",
    ],
    routeSteps: [
      "Walk towards Mubeen Master Rd near Shiv Mandir in Gauripada.",
      "Locate Curewell Pharmacy; Laxmi Ajit Complex is directly opposite.",
      "Head up to the 1st Floor to visit SmartEdge Academy's AC computer labs and admissions desk.",
    ],
    localDemandSummary:
      "Students and graduates living in Gauripada, Samad Nagar, and Bhiwandi East (421305) have immediate walking access to SmartEdge Academy's AC computer labs for 1, 2 & 3-month fast-track AI and software engineering batches.",
    topCourses: [
      { slug: "python-developer", title: "Python Developer", duration: "3–5 Months", fee: "From ₹5,000/-" },
      { slug: "digital-marketing-ai", title: "Digital Marketing with AI", duration: "3 Months", fee: "From ₹5,000/-" },
      { slug: "data-analyst", title: "Data Analyst & Power BI", duration: "2–3 Months", fee: "From ₹5,000/-" },
      { slug: "chatgpt-for-professionals", title: "ChatGPT for Professionals", duration: "1–2 Months", fee: "From ₹5,000/-" },
      { slug: "java-developer", title: "Java Developer", duration: "3–6 Months", fee: "From ₹5,000/-" },
    ],
    faqs: [
      {
        question: "Where exactly is SmartEdge Academy located in Gauripada, Bhiwandi 421305?",
        answer:
          "SmartEdge Academy is located on the 1st Floor of Laxmi Ajit Complex, Mubeen Master Rd, near Shiv Mandir and directly opposite Curewell Pharmacy in Gauripada, Bhiwandi, Maharashtra 421305.",
      },
      {
        question: "Can Gauripada college students attend morning or evening lab batches?",
        answer:
          "Yes, we run flexible morning (9:00 AM–12:00 PM) and evening (4:00 PM–7:00 PM) Monday to Saturday offline practical lab batches so you can easily attend alongside your degree college.",
      },
    ],
  },
  {
    slug: "dhamankar-naka-kamatghar-421302",
    areaName: "Dhamankar Naka, Kamatghar & Bhiwandi 421302",
    shortLabel: "Dhamankar Naka (421302)",
    pinCode: "421302",
    headline:
      "IT Training & Computer Classes Near Dhamankar Naka & Kamatghar (421302)",
    seoTitle:
      "IT & AI Classes Near Dhamankar Naka (421302) | SmartEdge",
    seoDescription:
      "8–10 min auto commute from Dhamankar Naka & Kamatghar (421302) to offline IT, Python, Data Analytics & AI labs in Gauripada. Fees from ₹5,000.",
    travelTime: "8–10 Mins by Auto",
    distance: "2.4 km",
    commuteMode: "Frequent shared autos from Dhamankar Naka Circle towards Gauripada",
    landmarks: [
      "Dhamankar Naka Circle (421302)",
      "Kamatghar Main Road",
      "Bhiwandi Road Railway Station Approach",
      "Shiv Mandir / Curewell Pharmacy, Gauripada",
    ],
    routeSteps: [
      "Board a shared auto-rickshaw from Dhamankar Naka Circle heading towards Gauripada / Mubeen Master Rd.",
      "Get down near Shiv Mandir / Curewell Pharmacy in Gauripada.",
      "Walk into 1st Floor, Laxmi Ajit Complex (opposite Curewell Pharmacy).",
    ],
    localDemandSummary:
      "Students from Dhamankar Naka, Kamatghar, Padma Nagar, and 421302 commute in under 10 minutes to access practical lab-driven training in Java, Full Stack MERN, Power BI, and Digital Marketing with AI.",
    topCourses: [
      { slug: "java-developer", title: "Java Developer", duration: "3–6 Months", fee: "From ₹5,000/-" },
      { slug: "mern-stack", title: "MERN Full Stack", duration: "4–6 Months", fee: "From ₹5,000/-" },
      { slug: "digital-marketing-ai", title: "Digital Marketing with AI", duration: "3 Months", fee: "From ₹5,000/-" },
      { slug: "ai-courses-bhiwandi", title: "AI Courses & Automation", duration: "1–3 Months", fee: "From ₹5,000/-" },
      { slug: "data-analyst", title: "Data Analyst & Power BI", duration: "3 Months", fee: "From ₹5,000/-" },
    ],
    faqs: [
      {
        question: "How long does it take to reach SmartEdge Academy from Dhamankar Naka (421302)?",
        answer:
          "Our Gauripada campus is only 8 to 10 minutes from Dhamankar Naka and Kamatghar (421302) via frequent shared autos stopping directly near Shiv Mandir on Mubeen Master Rd.",
      },
      {
        question: "What are the starting course fees for students from 421302?",
        answer:
          "Fast-track 1-month and 2-month AI and productivity programs start from just ₹5,000/-, with flexible installment options available for 3-month and 6-month job-ready tracks.",
      },
    ],
  },
  {
    slug: "mankoli-bhiwandi",
    areaName: "Mankoli & Mumbai-Nashik Highway Corridor",
    shortLabel: "Mankoli Corridor",
    pinCode: "421302 / 421305",
    headline:
      "AI, Data Analytics & IT Courses Near Mankoli Naka, Bhiwandi",
    seoTitle:
      "IT & AI Training Near Mankoli Naka Bhiwandi | SmartEdge",
    seoDescription:
      "12–15 min commute from Mankoli Naka & Mumbai-Nashik Highway to practical Power BI, SQL, coding & AI automation classes from ₹5,000.",
    travelTime: "12–15 Mins by Bus / Auto",
    distance: "4.5 km",
    commuteMode: "Direct shared autos & TMT/ST buses via Mankoli–Narpoli–Gauripada",
    landmarks: [
      "Mankoli Naka (Mumbai-Nashik Highway)",
      "Mankoli Logistics & Warehouse Parks",
      "Narpoli Junction",
      "Gauripada Shiv Mandir Landmark",
    ],
    routeSteps: [
      "Take an auto or city bus from Mankoli Naka towards Bhiwandi City / Narpoli.",
      "Continue straight towards Gauripada / Mubeen Master Road.",
      "Stop opposite Curewell Pharmacy near Shiv Mandir and visit 1st Floor, Laxmi Ajit Complex.",
    ],
    localDemandSummary:
      "Because Mankoli sits at the heart of Bhiwandi's logistics and warehousing hub, local employers actively hire skilled Data Analysts, Power BI developers, MIS executives, and n8n Business Automation specialists.",
    topCourses: [
      { slug: "data-analyst", title: "Data Analyst & Power BI", duration: "2–3 Months", fee: "From ₹5,000/-" },
      { slug: "n8n-workflow-automation", title: "n8n Workflow Automation", duration: "2–3 Months", fee: "From ₹5,000/-" },
      { slug: "sql-developer", title: "SQL Developer", duration: "2–3 Months", fee: "From ₹5,000/-" },
      { slug: "python-developer", title: "Python & PPA Automation", duration: "3–5 Months", fee: "From ₹5,000/-" },
      { slug: "power-bi", title: "Power BI & Advanced Excel", duration: "2–3 Months", fee: "From ₹5,000/-" },
    ],
    faqs: [
      {
        question: "Which courses are best for logistics & warehouse job seekers near Mankoli?",
        answer:
          "Our Data Analyst (Excel, SQL, Power BI), Business Automation (n8n/CRM), and PPA Python tracks train you directly on supply chain and warehouse MIS reporting projects tailored for Mankoli employers.",
      },
      {
        question: "Do you offer Saturday or evening batches for working professionals from Mankoli?",
        answer:
          "Yes! We offer evening batches (4:00 PM–7:00 PM) and Saturday intensive sessions between 09:00 AM and 07:00 PM so working staff can upskill without disrupting work shifts.",
      },
    ],
  },
  {
    slug: "anjurphata-kalher-kasheli",
    areaName: "Anjurphata, Kalher & Kasheli Belt",
    shortLabel: "Anjurphata & Kalher",
    pinCode: "421302",
    headline:
      "Best Software, AI & Digital Marketing Institute Near Anjurphata & Kalher",
    seoTitle:
      "IT & AI Courses Near Anjurphata & Kalher | SmartEdge",
    seoDescription:
      "10–14 min commute from Anjurphata, Kalher & Kasheli to offline React, MERN, Java, Python, Digital Marketing & AI batches from ₹5,000.",
    travelTime: "10–14 Mins by Auto / Bus",
    distance: "3.8 km",
    commuteMode: "Direct autos along Anjurphata–Dhamankar Naka–Gauripada route",
    landmarks: [
      "Anjurphata Flyover & Junction",
      "Bhiwandi Road Railway Station",
      "Kalher / Kasheli Pipe Line Corridor",
      "Curewell Pharmacy, Mubeen Master Rd",
    ],
    routeSteps: [
      "From Anjurphata Junction or Bhiwandi Road Station, take a shared auto towards Dhamankar Naka / Gauripada.",
      "Continue to Mubeen Master Rd near Shiv Mandir in Gauripada.",
      "Visit SmartEdge Academy on the 1st Floor of Laxmi Ajit Complex (opp. Curewell Pharmacy).",
    ],
    localDemandSummary:
      "Conveniently connected to Bhiwandi Road Railway Station and Anjurphata, our Gauripada labs serve engineering, BSc IT, BCA, and BCom students traveling from Kalher, Kasheli, and Anjurphata without spending hours commuting to Thane or Mumbai.",
    topCourses: [
      { slug: "mern-stack", title: "MERN Full Stack", duration: "4–6 Months", fee: "From ₹5,000/-" },
      { slug: "cloud-devops", title: "Cloud & DevOps", duration: "3–6 Months", fee: "From ₹5,000/-" },
      { slug: "digital-marketing-ai", title: "Digital Marketing with AI", duration: "3 Months", fee: "From ₹5,000/-" },
      { slug: "antigravity-ai-development", title: "Antigravity AI Dev", duration: "3 Months", fee: "From ₹5,000/-" },
      { slug: "java-developer", title: "Java Developer", duration: "3–6 Months", fee: "From ₹5,000/-" },
    ],
    faqs: [
      {
        question: "Why travel from Anjurphata or Kalher to SmartEdge Academy instead of Thane/Mumbai coaching centers?",
        answer:
          "You save 2+ hours of daily train/traffic fatigue while getting 70% hands-on AC computer lab practice, AI-powered development tools, 1-on-1 mock interviews, and fees starting ₹5,000/- right in Bhiwandi.",
      },
      {
        question: "Are 12th pass and non-IT graduates from Anjurphata eligible?",
        answer:
          "Yes! Anyone who is 12th pass or pursuing/completed BCom, BSc, BA, BCA, or Engineering can enroll from scratch.",
      },
    ],
  },
  {
    slug: "narpoli-chavindra-vanjarpatti",
    areaName: "Narpoli, Chavindra & Vanjarpatti",
    shortLabel: "Narpoli, Chavindra & Vanjarpatti",
    pinCode: "421302 / 421305",
    headline:
      "Job-Oriented Computer, AI & Coding Classes Near Narpoli, Chavindra & Vanjarpatti",
    seoTitle:
      "IT Classes Near Narpoli & Vanjarpatti | SmartEdge Academy",
    seoDescription:
      "5–10 min commute from Narpoli, Chavindra & Vanjarpatti Naka to practical 1–3 month IT, coding & AI computer classes starting from ₹5,000.",
    travelTime: "5–10 Mins by Auto",
    distance: "1.8 – 3.0 km",
    commuteMode: "Quick auto ride via Vanjarpatti Naka / Narpoli to Mubeen Master Rd",
    landmarks: [
      "Vanjarpatti Naka",
      "Chavindra Main Road",
      "Narpoli Industrial & Residential Hub",
      "Shiv Mandir & Curewell Pharmacy (Gauripada)",
    ],
    routeSteps: [
      "Catch an auto-rickshaw from Vanjarpatti Naka, Chavindra, or Narpoli heading towards Gauripada / Shiv Mandir.",
      "Alight right in front of Curewell Pharmacy on Mubeen Master Road.",
      "Step into 1st Floor, Laxmi Ajit Complex for a free campus tour and career counselling.",
    ],
    localDemandSummary:
      "Just minutes away from Vanjarpatti, Chavindra, and Narpoli, SmartEdge Academy empowers local graduates and business families to master Digital Marketing with AI, Graphic Designing, Frontend Web Dev, and Python Automation.",
    topCourses: [
      { slug: "digital-marketing-ai", title: "Digital Marketing with AI", duration: "3 Months", fee: "From ₹5,000/-" },
      { slug: "graphic-designer", title: "Graphic Designer with AI", duration: "3 Months", fee: "From ₹5,000/-" },
      { slug: "front-end-developer", title: "Front End Developer", duration: "3–4 Months", fee: "From ₹5,000/-" },
      { slug: "ai-tools-productivity", title: "AI Tools & Productivity", duration: "1–2 Months", fee: "From ₹5,000/-" },
      { slug: "python-developer", title: "Python Developer", duration: "3–5 Months", fee: "From ₹5,000/-" },
    ],
    faqs: [
      {
        question: "How close is SmartEdge Academy to Vanjarpatti Naka, Chavindra, and Narpoli?",
        answer:
          "Laxmi Ajit Complex in Gauripada (421305) is only 5 to 10 minutes by shared auto from Vanjarpatti Naka, Chavindra, and Narpoli.",
      },
      {
        question: "Can business owners and BCom graduates from Narpoli learn Digital Marketing or AI Automation?",
        answer:
          "Yes! Our 3-month Digital Marketing with AI and 2-month AI/n8n Automation programs require zero coding experience and help you either land agency/corporate jobs or scale your own business.",
      },
    ],
  },
]

export function getLocationBySlug(slug: string): LocalAreaConfig | undefined {
  return LOCAL_AREAS.find((loc) => loc.slug === slug)
}
