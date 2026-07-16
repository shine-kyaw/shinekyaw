// EDIT HERE: This file contains every personal detail shown on the site.
export const profile = {
  name: "Shine Kyaw", initials: "SK", eyebrow: "Student · Researcher · Builder",
  headline: "Exploring how ideas, markets, and technology become real-world projects.",
  intro: "I study how businesses grow, how markets move, and how technology can turn a good question into something useful.",
  email: "shine@astermade.com", location: "Yangon, Myanmar",
  resumePath: "./resume/", // Relative path works locally and on GitHub Pages.
  proofStrip: ["MathSprout Developer", "Website-Studio Founder", "2× MUN Honorable Mention"],
};
export const navigation = ["About", "Focus", "Projects", "Experience", "Resume", "Contact"];
export const focusAreas = [
  { n:"01", title:"Business & Strategy", text:"Business models, positioning, operations, competitive advantage, and the choices that shape a company." },
  { n:"02", title:"Economics & Markets", text:"Incentives, industries, macroeconomic change, and the forces behind market behaviour." },
  { n:"03", title:"Investing & Finance", text:"Company analysis, public markets, valuation, investment research, and disciplined financial thinking." },
  { n:"04", title:"Entrepreneurship", text:"Turning early ideas into products, testing assumptions, understanding customers, and building practical plans." },
  { n:"05", title:"AI & Technology", text:"Using AI, websites, and digital tools thoughtfully to research, create, automate, and execute." },
  { n:"06", title:"Leadership & Communication", text:"MUN, structured debate, writing, presenting ideas, collaborating, and leading with clarity." },
];
export type Project = { name:string; category:string; year:string; status:string; summary:string; opportunity:string; role:string; skills:string[]; links?: {label:string; href:string}[]; caseStudy?: {title:string; text:string}[]; };
export const projects: Project[] = [
  { name:"Aster", category:"Business", year:"2026", status:"In development", summary:"A premium website studio concept built around considered strategy, distinctive design, and clear digital experiences.", opportunity:"Explore how a focused creative service can combine positioning, process, and quality execution.", role:"Concept, brand direction, business planning, web strategy", skills:["Positioning","Web design","Business models"] },
  { name:"Foliyo", category:"Investing", year:"2026", status:"Ongoing", summary:"A stock-market education blog designed to make foundational investing knowledge more accessible.", opportunity:"Translate complex market ideas into useful, approachable writing without losing accuracy.", role:"Research, writing, editorial direction", skills:["Investment research","Writing","Content strategy"] },
  { name:"MathSprout", category:"Technology", year:"2026", status:"Ongoing team project", summary:"A math-learning game for young children, developed alongside a team website and market-research report to explore how playful digital experiences can support early mathematics.", opportunity:"Make foundational math practice—such as counting, comparing, subtraction, and progressive levels—feel engaging, understandable, and age-appropriate.", role:"Team project: product concept, research, game and web development", skills:["Math education research","Product design","Web development","Team collaboration"], links:[{label:"Play the game",href:"https://team-06-game-ivory.vercel.app/"},{label:"Team website",href:"https://shine-kyaw.github.io/mathsprout/"},{label:"Market research",href:"https://future-designer-2026.github.io/team-6-mobile-math-games/#overview"}] },
  { name:"Model United Nations: Research Under Pressure", category:"Leadership", year:"2025–2026", status:"2× Honorable Mention", summary:"A sustained practice in turning policy research into speeches, negotiation, crisis strategy, and collaborative action under time pressure.", opportunity:"Move from a researched position to clear decisions, persuasive communication, and workable coalitions as the room changes.", role:"Delegate, speaker, negotiator, and crisis strategist", skills:["Policy research","Public speaking","Negotiation","Coalition-building","Crisis strategy"], caseStudy:[{title:"Research",text:"Investigating international issues, understanding national positions, preparing evidence and arguments, and writing position papers and policy proposals."},{title:"Communication",text:"Delivering formal speeches, answering points of information, making arguments clearly and concisely, and adjusting language for different audiences."},{title:"Strategy",text:"Building alliances, responding to opposition, planning directives, managing evolving crisis information, and balancing short-term tactics with longer-term goals."},{title:"Collaboration",text:"Negotiating with other delegates, drafting shared solutions, reconciling competing priorities, and contributing consistently throughout committee sessions."}] },
];
export const journey = [
  { date:"Present", type:"Independent learning", title:"Building across business, markets & technology", place:"Self-directed", text:"Developing projects that connect research, strategic thinking, communication, and modern digital tools." },
  { date:"April 2026", type:"Model United Nations", title:"Honorable Mention and highest committee point total", place:"International School Yangon · Fictional Committee", text:"Represented Nick Wilde in a fast-moving Zootopia crisis committee, earning 128 recorded points through 16 speeches, 54 points of information, six directives, and sustained strategic participation." },
  { date:"April 2025", type:"Model United Nations", title:"Honorable Mention at my debut MYMUN conference", place:"Yangon International School · Human Rights Council", text:"Represented the Kingdom of the Netherlands and received an Honorable Mention while debating digital privacy, national security, discrimination, and LGBTQ+ rights." },
  { date:"[Date]", type:"Education", title:"Add school or academic programme", place:"[Location]", text:"Replace this entry with a concise description of your studies, relevant subjects, and direction." },
  { date:"[Date]", type:"Experience", title:"Add internship or work experience", place:"[Organisation]", text:"Describe the responsibility, what you contributed, and what the experience taught you." },
  { date:"[Date]", type:"Leadership", title:"Add leadership or competition entry", place:"[Organisation]", text:"Include a position, initiative, MUN conference, volunteering role, or meaningful achievement." },
];
export const skills = [
  { title:"Research & Analysis", current:["Market research","Company analysis","Policy research","Position analysis","Evidence synthesis","Crisis assessment"], developing:["Economic research","Advanced valuation"] },
  { title:"Business & Finance", current:["Business-model development","Competitive analysis","Investment research","Strategic thinking"], developing:["Financial modelling","Accounting depth"] },
  { title:"Communication", current:["Writing","Presentations","Public speaking","Persuasive argument","Points of information","Formal writing","Rapid response"], developing:["Editorial writing"] },
  { title:"Strategy & Leadership", current:["Negotiation","Coalition-building","Crisis strategy","Directive development","Decision-making under pressure"], developing:["Long-term strategic planning"] },
  { title:"Digital & Creative", current:["AI-assisted workflows","Website planning","Prompt development","Content strategy","Visual direction"], developing:["Frontend development","Product design systems"] },
];
export const interests = ["Investing & markets","Business building","Artificial intelligence","Web design","MUN & global affairs","Writing & research","Sports & fitness","Travel & place"];
export const socials = [
  { label:"GitHub", href:"https://github.com/shine-kyaw" },
  { label:"Aster", href:"https://astermade.com" },
  { label:"Email", href:"mailto:shine@astermade.com" },
];
