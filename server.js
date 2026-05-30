const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

const personalData = {
  profile: "Entry-level data analyst with practical experience in data cleaning, analysis, and visualization. Skilled in R programming and currently developing proficiency in Python and machine learning. Strong ability to work with datasets, extract insights, and present findings clearly.",
  contact: {
    email: "angelightsanga8@gmail.com",
    phone: "0616312069",
    location: "Dar es Salaam, Tanzania"
  },
  skills: {
    languages: ["R Programming (Advanced)", "Python (Basic / Developing)", "Markdown", "SQL"],
    tools: ["RStudio", "Jupyter Notebook", "Microsoft Excel / Google Sheets", "QGIS (Spatial Data)", "Power BI", "Visual Studio Code"],
    proficiencies: ["Data Analysis & Visualizations", "Data Cleaning & Preprocessing", "Automated Web Scraping", "Statistical Problem Solving"]
  },
  projects: [
    {
      icon: "📈",
      title: "NECTA Data Analysis Project (CSEE 2024)",
      objective: "Collected, managed, and systematically examined Tanzanian school academic performance data to reveal underlying success factors.",
      details: ["Data Cleaning: Performed structural pre-processing and handled missing data arrays using R.", "Insights: Extracted school rankings, pass-rate trends, and localized regional performance distributions."],
      tags: ["R Programming", "RStudio", "ggplot2"]
    },
    {
      icon: "🌐",
      title: "Automated Web Scraping & Data Structuring",
      objective: "Designed scripts to crawl and systematically extract raw unformatted data arrays from live online target domains.",
      details: ["Pipeline Execution: Successfully structured chaotic HTML code and raw strings into orderly CSV/Excel layouts ready for downstream analysis."],
      tags: ["Python", "Web Scraping Libraries", "Microsoft Excel"]
    },
    {
      icon: "🎓",
      title: "Coursework & Applied Statistical Interpretations",
      objective: "Executed complex operational data assessments across standard university assignments at the Eastern Statistical Training Center.",
      details: ["Applied standard statistical test models to realistic industry-representative test data assets."],
      tags: ["Jupyter Notebook", "QGIS", "Excel"]
    }
  ]
};

app.get('/api/portfolio', (req, res) => {
  res.json(personalData);
});

app.listen(PORT, () => {
  console.log(`Backend server running smoothly on port ${PORT}`);
});
