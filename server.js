const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

// Root route (important for Render)
app.get('/', (req, res) => {
  res.send('API is running...');
});
app.get('/api/portfolio', (req, res) => {
  res.json(personalData);
});

const personalData = {
  profile: "Entry-level data analyst...",
  contact: {
    email: "angelightsanga8@gmail.com",
    phone: "0616312069",
    location: "Dar es Salaam, Tanzania"
  },
  skills: {
    languages: ["R Programming (Advanced)", "Python (Basic / Developing)", "Markdown", "SQL"],
    tools: ["RStudio", "Jupyter Notebook", "Microsoft Excel / Google Sheets", "QGIS", "Power BI", "VS Code"],
    proficiencies: ["Data Analysis", "Data Cleaning", "Web Scraping", "Statistical Analysis"]
  },
  projects: []
};

app.get('/api/portfolio', (req, res) => {
  res.json(personalData);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
