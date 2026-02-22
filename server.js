const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');

const app = express();

// Configure Handlebars as view engine
app.engine('hbs', engine({
  extname: 'hbs',
  partialsDir: path.join(__dirname, 'views', 'partials'),
  defaultLayout: 'layout'
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Custom Handlebars helpers
app.engine('hbs', engine({
  extname: 'hbs',
  partialsDir: path.join(__dirname, 'views', 'partials'),
  defaultLayout: 'layout',
  helpers: {
    // Helper to format skills by category
    skillCategory: function(skills, category) {
      return skills.filter(s => s.category === category).map(s => s.name);
    },
    // Helper to check if experience is current
    isCurrent: function(isCurrent, options) {
      if (isCurrent) {
        return options.fn(this);
      } else {
        return options.inverse(this);
      }
    },
    // Helper to compare two values
    eq: function(a, b) {
      return a === b;
    }
  }
}));

// Resume data
const resumeData = {
  name: 'David Hong',
  title: 'Web Developer Intern',
  email: '2022086hong@aupp.edu.kh',
  phone: '',
  location: '',
  summary: 'Passionate learner currently studying web development and gaining practical experience in website planning and digital architecture. Focused on understanding how business requirements translate into effective web solutions.',
  
  experience: [
    {
      company: 'Fusegap',
      position: 'Intern - Website Planning & Structure',
      startDate: 'Current',
      endDate: 'Present',
      isCurrent: true,
      responsibilities: [
        'Assisted in updating and maintaining company website content',
        'Understood website architecture including frontend structure vs backend support',
        'Participated in structuring page hierarchy and organizing information flow',
        'Learned how business requirements translate into digital layout'
      ]
    }
  ],

  skills: [
    { name: 'HTML', category: 'Frontend' },
    { name: 'CSS', category: 'Frontend' },
    { name: 'JavaScript', category: 'Languages' },
    { name: 'Website Structure', category: 'Planning' },
    { name: 'Content Management', category: 'Planning' },
    { name: 'Information Architecture', category: 'Planning' }
  ],

  education: [
    {
      school: 'AUPP',
      degree: 'Bachelor Degree',
      field: 'Computer Science',
      year: '2022-Present'
    },
    {
      school: 'BISPP',
      degree: 'High School',
      field: 'General Education',
      year: '2008-2021'
    }
  ]
};

// Routes
app.get('/', (req, res) => {
  res.render('index', resumeData);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Resume app running at http://localhost:${PORT}`);
});
