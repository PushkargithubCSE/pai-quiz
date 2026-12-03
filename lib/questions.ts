export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

export interface Participant {
  id: string;
  name: string;
  phone: string;
  state: string;
  district: string;
  block: string;
  gp: string;
  score: number;
  totalQuestions: number;
  answers: number[];
  completedAt: string;
  timeTaken: number;
}

export const questions: Question[] = [
  { id: 1, question: "What does PAI stand for?", options: ["Panchayat Administration Index", "Public Advancement Index", "Panchayat Assessment Initiative", "Panchayat Advancement Index"], 
    correctAnswer: 3, category: "PAI" },

  { id: 2, question: "Which ministry developed PAI?", options: ["Ministry of Panchayati Raj", "Ministry of Rural Development", "Ministry of Home Affairs", "Ministry of Housing and Urban Affairs"],
     correctAnswer: 0, category: "PAI" },

  { id: 3, question: "What is the purpose of PAI?", options: ["To collect taxes from villages", "To conduct elections of Panchayat members", "To measure development progress of Gram Panchayats", "To allocate funds among States"],
     correctAnswer: 2, category: "PAI" },

  { id: 4, question: "How many Gram Panchayats are assessed through PAI?", options: ["About 1.5 lakh", "About 3.5 lakh", "About 2.59 lakh", "About 5 lakh"],
     correctAnswer: 2, category: "PAI" },

  { id: 5, question: "Which global framework is PAI linked to?", options: ["Sustainable Development Goals (SDGs)", "Millennium Development Goals (MDGs)", "Paris Climate Agreement", "Sendai Framework for Disaster Risk Reduction"], 
    correctAnswer: 0, category: "PAI" },

  { id: 6, question: "How many SDGs has India committed to achieve?", options: ["12 SDGs", "15 SDGs", "20 SDGs", "17 SDGs"], 
    correctAnswer: 3, category: "SDGs" },

  { id: 7, question: "What does LSDG stand for?", options: ["Local Social Development Goals", "Localization of Sustainable Development Goals", "Legal Standards for Development Governance", "Large-Scale Development Goals"], 
    correctAnswer: 1, category: "SDGs" },

  { id: 8, question: "Why are SDGs localized at the Panchayat level?", options: ["To achieve SDGs through grassroots governance", "To reduce the number of Panchayats", "To replace State governments", "To increase central control over villages"], 
    correctAnswer: 0, category: "SDGs" },

  { id: 9, question: "How many themes are included in PAI?", options: ["Five themes", "Seven themes", "Nine themes", "Eleven themes"],
     correctAnswer: 2, category: "PAI" },

  { id: 10, question: "Which platforms does MoPR use to share updates, announcements and media regarding PAI activities?", options: ["Only newspaper advertisements", "Only Doordarshan broadcasts", "Only SMS and postal mail", "Social media handles (YouTube/Instagram, X) and the PAI portal"],
     correctAnswer: 3, category: "PAI" },

  { id: 11, question: "How many indicators are used in PAI 3.0?", options: ["516 indicators", "156 indicators", "119 indicators", "150 indicators"], 
    correctAnswer: 1, category: "PAI 3.0" },

  { id: 12, question: "How many unique indicators are used in PAI 3.0?", options: ["99 unique indicators", "125 unique indicators", "119 unique indicators", "150 unique indicators"],
    correctAnswer: 1, category: "PAI 3.0" },

  { id: 13, question: "How many data points are used in PAI 3.0?", options: ["150 data points", "210 data points", "275 data points", "241 data points"],
    correctAnswer: 3, category: "PAI 3.0" },

  { id: 14, question: "What is the role of Gram Sabha in the PAI process?", options: ["To verify and approve Panchayat data", "To prepare the Panchayat budget", "To conduct village surveys", "To monitor government schemes"],
    correctAnswer: 0, category: "PAI" },

  { id: 15, question: "Which body verifies the data at the village level before submission?", options: ["Gram Sabha", "Post Office", "Block Office", "District Office"],
    correctAnswer: 0, category: "PAI" },

  { id: 16, question: "Why was the Panchayat Advancement Index developed?", options: ["To rank State capitals by population", "To measure progress of Gram Panchayats toward LSDGs", "To audit the accounts of Zila Parishads", "To replace the Census of India"],
    correctAnswer: 1, category: "PAI" },

  { id: 17, question: "How does PAI help Gram Panchayats in planning?", options: ["By fixing tax rates for villages", "By appointing Panchayat officials", "By providing ready-made plans without any data", "By providing evidence-based development assessment"], 
    correctAnswer: 3, category: "PAI" },

  { id: 18, question: "Which principle ensures development benefits reach all people?", options: ["Leaving No One Behind (LNOB)", "Ease of Doing Business", "Sabka Bhugtan", "Make in India"],
    correctAnswer: 0, category: "SDGs" },

  { id: 19, question: "Why are SDGs localized through Panchayats?", options: ["Because Panchayats have the largest budgets", "Because Panchayats frame national laws", "Because most development challenges exist at the grassroots level", "Because urban areas have no development challenges"],
    correctAnswer: 2, category: "SDGs" },

  { id: 20, question: "How does PAI support achievement of SDGs?", options: ["By funding all SDG projects directly", "By reducing the number of SDG targets", "By tracking LSDG progress at the Panchayat level", "By tracking only national-level GDP"], 
    correctAnswer: 2, category: "SDGs" },
];