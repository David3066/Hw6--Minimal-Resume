# Resume Application

A simple yet professional resume application built with Express.js and Handlebars.

## Project Overview

This is a minimal resume application that demonstrates key Handlebars templating features and Express.js fundamentals.

## Features Implemented

### 1. **Handlebars View Engine**
- Configured Handlebars as the primary view engine for Express
- Set up layout.hbs as the default template wrapper

### 2. **View Partials**
The application uses three main partials to keep the code organized:
- `experience-item.hbs` - Renders individual work experience entries
- `education-item.hbs` - Renders education entries
- `skills-section.hbs` - Renders organized skills by category

### 3. **Sections**
The resume is divided into logical sections:
- Professional Summary
- Work Experience
- Skills (organized by category)
- Education
- Certifications

### 4. **Handlebars Helper Functions**
Three custom helpers are implemented:

- **`isCurrent`** - Conditional helper that checks if a job is current and displays "Present" instead of an end date
- **`eq`** - Equality comparison helper used for filtering skills by category
- **Built-in helpers used**: `if`, `each`, `else`, which are standard Handlebars helpers

Example of `isCurrent` usage:
```handlebars
{{#isCurrent isCurrent}}
  <span class="current">Present</span>
{{else}}
  {{endDate}}
{{/isCurrent}}
```

Example of `each` loop:
```handlebars
{{#each experience}}
  {{> experience-item this}}
{{/each}}
```

### 5. **Render Context**
The resume data is passed as context from the server:
```javascript
const resumeData = {
  name: 'Alex Johnson',
  title: 'Full Stack Developer',
  experience: [...],
  skills: [...],
  education: [...]
};

res.render('index', resumeData);
```

### 6. **Web Design**
Basic but clean CSS styling is included to make the resume professional and readable:
- Responsive grid layout for skills
- Styled sections with visual hierarchy
- Print-friendly design
- Modern color scheme

## File Structure

```
hw 6/
├── server.js                          # Main application file
├── package.json                       # Project dependencies
├── views/
│   ├── index.hbs                      # Main resume template
│   ├── layouts/
│   │   └── layout.hbs                 # Base layout template
│   └── partials/
│       ├── experience-item.hbs        # Work experience partial
│       ├── education-item.hbs         # Education partial
│       └── skills-section.hbs         # Skills section partial
```

## Installation & Running

1. Install dependencies:
   ```
   npm install
   ```

2. Start the server:
   ```
   npm start
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Technologies Used

- **Express.js** - Web application framework
- **express-handlebars** - Handlebars view engine for Express
- **Node.js** - JavaScript runtime environment

## How It Works

1. The server.js file sets up Express and configures Handlebars
2. Custom helpers are registered for use in templates
3. Resume data is stored in a JavaScript object on the server
4. When a request comes to the root route, the data is passed to the index.hbs template
5. Handlebars renders the template with the data, using partials and helpers as needed
6. The final HTML is sent to the browser and styled with CSS

## Notes

- The resume content is hardcoded in server.js for simplicity
- The application runs on port 3000 by default
- The design is responsive and works on various screen sizes
- The resume is also print-friendly (optimized for PDF export)
