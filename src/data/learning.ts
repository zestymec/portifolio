import type { LearningTrack } from "@/types";

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: "python-bootcamp",
    title: "100 Days of Code: Python Pro Bootcamp",
    platform: "Angela Yu — Udemy",
    status: "active",
    period: "Active learning",
    topics: ["Python fundamentals", "OOP", "automation", "Pandas and APIs"],
  },
  {
    id: "ml-specialization",
    title: "Machine Learning Specialization",
    platform: "Andrew Ng — DeepLearning.AI",
    status: "active",
    period: "Coursework / developing",
    topics: ["Machine learning foundations", "Model evaluation", "Supervised learning"],
  },
  {
    id: "mlops",
    title: "MLOps Specialization",
    platform: "Andrew Ng — DeepLearning.AI",
    status: "active",
    period: "Coursework / developing",
    topics: ["MLOps foundations", "Deployment concepts", "Data workflows"],
  },
  {
    id: "datatalks-kaggle",
    title: "Data community and practice",
    platform: "DataTalks.Club · Kaggle",
    status: "active",
    period: "Ongoing learning",
    topics: ["Data practice", "Kaggle", "Python projects"],
  },
];
