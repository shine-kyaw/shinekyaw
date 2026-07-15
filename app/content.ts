// EDIT HERE: This file contains every personal detail shown on the site.
export const profile = {
  name: "Shine Kyaw", initials: "SK", eyebrow: "Student · Researcher · Builder",
  headline: "Exploring how ideas, markets, and technology become real-world projects.",
  intro: "I study how businesses grow, how markets move, and how technology can turn a good question into something useful.",
  email: "shine@astermade.com", location: "Yangon, Myanmar",
  resumePath: "./resume/", // Relative path works locally and on GitHub Pages.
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
export type Project = { name:string; category:string; year:string; status:string; summary:string; opportunity:string; role:string; skills:string[]; };
export const projects: Project[] = [
  { name:"Aster", category:"Business", year:"2026", status:"In development", summary:"A premium website studio concept built around considered strategy, distinctive design, and clear digital experiences.", opportunity:"Explore how a focused creative service can combine positioning, process, and quality execution.", role:"Concept, brand direction, business planning, web strategy", skills:["Positioning","Web design","Business models"] },
  { name:"Foliyo", category:"Investing", year:"2026", status:"Ongoing", summary:"A stock-market education blog designed to make foundational investing knowledge more accessible.", opportunity:"Translate complex market ideas into useful, approachable writing without losing accuracy.", role:"Research, writing, editorial direction", skills:["Investment research","Writing","Content strategy"] },
  { name:"Market Research Case Study", category:"Research", year:"[Year]", status:"Placeholder", summary:"A structured analysis of a company, industry, investment idea, or emerging business trend.", opportunity:"Define the question, evaluate credible sources, and build a defensible point of view.", role:"[Add your contribution]", skills:["Source evaluation","Analysis","Synthesis"] },
  { name:"Business Plan Project", category:"Business", year:"[Year]", status:"Placeholder", summary:"A complete venture concept spanning product design, market analysis, commercial model, team, and risk.", opportunity:"Move from an interesting concept to a coherent, testable plan.", role:"[Add your contribution]", skills:["Planning","Market analysis","Strategy"] },
  { name:"AI Website Build", category:"Technology", year:"[Year]", status:"Placeholder", summary:"A digital experience created through a deliberate AI-assisted design and development workflow.", opportunity:"Use AI as a thinking and execution tool while maintaining human judgment and quality control.", role:"[Add your contribution]", skills:["AI workflows","Frontend","Visual direction"] },
  { name:"MUN & Leadership Project", category:"Leadership", year:"[Year]", status:"Placeholder", summary:"A conference, position paper, speech, leadership role, or student-led initiative.", opportunity:"Research a position, communicate it persuasively, and work constructively with others.", role:"[Add your contribution]", skills:["Public speaking","Research","Collaboration"] },
];
export const journey = [
  { date:"Present", type:"Independent learning", title:"Building across business, markets & technology", place:"Self-directed", text:"Developing projects that connect research, strategic thinking, communication, and modern digital tools." },
  { date:"[Date]", type:"Education", title:"Add school or academic programme", place:"[Location]", text:"Replace this entry with a concise description of your studies, relevant subjects, and direction." },
  { date:"[Date]", type:"Experience", title:"Add internship or work experience", place:"[Organisation]", text:"Describe the responsibility, what you contributed, and what the experience taught you." },
  { date:"[Date]", type:"Leadership", title:"Add leadership or competition entry", place:"[Organisation]", text:"Include a position, initiative, MUN conference, volunteering role, or meaningful achievement." },
];
export const skills = [
  { title:"Research & Analysis", current:["Market research","Company analysis","Structured problem-solving","Source evaluation"], developing:["Economic research","Advanced valuation"] },
  { title:"Business & Finance", current:["Business-model development","Competitive analysis","Investment research","Strategic thinking"], developing:["Financial modelling","Accounting depth"] },
  { title:"Communication", current:["Writing","Presentations","Public speaking","MUN & debate","Team collaboration"], developing:["Editorial writing","Negotiation"] },
  { title:"Digital & Creative", current:["AI-assisted workflows","Website planning","Prompt development","Content strategy","Visual direction"], developing:["Frontend development","Product design systems"] },
];
export const interests = ["Investing & markets","Business building","Artificial intelligence","Web design","MUN & global affairs","Writing & research","Sports & fitness","Travel & place"];
export const socials = [
  { label:"GitHub", href:"https://github.com/shine-kyaw" },
  { label:"Aster", href:"https://astermade.com" },
  { label:"Email", href:"mailto:shine@astermade.com" },
];
