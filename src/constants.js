// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/core.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/sql_server.png';
import firebaseLogo from './assets/tech_logo/ef.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/wipro_logo.png';
import agcLogo from './assets/company_logo/cognifyz_logo.png';
import newtonschoolLogo from './assets/company_logo/codeclause_logo.jpeg';

// Education Section Logo's
import glaLogo from './assets/education_logo/oist_logo.jpg';
import bsaLogo from './assets/education_logo/bsa_logo.png';
import vpsLogo from './assets/education_logo/dns.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/goride.jpg';
import csprepLogo from './assets/work_logo/wf.jpeg';
import movierecLogo from './assets/work_logo/fb.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: '.NET', logo: springbootLogo },
  
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MS SQL Server', logo: mongodbLogo },
      { name: 'EF Core', logo: firebaseLogo },
  
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'C#', logo: csharpLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Next-Gen Associate Trainee",
      company: "Wipro",
      date: "January 2025 - March 2025",
      desc: "Developed scalable full-stack web applications using C#, .NET Core, EF Core, Node.js, and React.js by implementing MVC architecture, RESTful APIs, and JWT authentication, and integrating ASP.NET Core APIs with Redux, Axios, and CORS to streamline CRUD operations and enhance reliability.",
      skills: [
        "C#",
        "React JS",
        "Node JS",
        ".NET",
        "ASP .NET Core",
        "EF Core",
        "MS SQL Server",
        "MVC",
        "Redux",
        "Axios",
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "Software Engineer Intern",
      company: "Cognifyz Technologies",
      date: "October 2023 - December 2023",
      desc: " Implemented object-oriented programming principles to debug and optimize C++ applications, improving performance by 20% and participated in code reviews and unit testing to enhance maintainability and reduce bugs by 15%.",
      skills: [
        "C++",
        "OOP",
        "DSA",
        "SDLC",
        "Debugging",
        "Unit Testing",
        "Code Review",
        "Version Control",
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Front-End Developer Intern",
      company: "CodeClause",
      date: "January 2023 - March 2023",
      desc: "Built and optimized React.js front-end modules with reusable components and API integrations, improving page load speed by 30% and collaborating with a 4-member agile team to deliver production-ready web solutions.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
        "React JS",
        "Redux",
        "Axios",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "Oriental Institute Of Science and Technology, Bhopal",
      date: "July 2020 - June 2024",
      grade: "8.30 CGPA",
      desc: "",
      degree: "B.Tech - Computer Science Engineering",
    },
    
    {
      id: 3,
      img: vpsLogo,
      school: "De Nobili School, Sindri ",
      date: "Feb 2015 - May 2016",
      grade: "70.6%",
      desc: "",
      degree: "ICSE - Secondary School Certificate",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GoRide",
      description:
        "GoRide is a fully integrated online vehicle rental platform that allows users to conveniently rent a wide variety of vehicles based on their preferences and requirements. It ensures a seamless booking process, flexible options, secure payments, and an enhanced travel experience.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript","Bootstrap","jQuery", "PHP", "MySQL"],
      github: "https://github.com/abhishek-kumar14/GoRide",
      webapp: "",
    },
    {
      id: 1,
      title: "WeatherWise",
      description:
        "WeatherWise is a responsive weather application that provides real-time weather updates, including temperature, humidity, and wind speed for any city worldwide. Powered by the OpenWeatherMap API, it offers an intuitive interface, smooth animations, and accurate forecasts for a seamless user experience.",
      image: csprepLogo,
      tags: ["HTML", "CSS", "JavaScript","OpenWeatherMap API"],
      github: "https://github.com/abhishek-kumar14/WeatherWise",
      webapp: "https://abhishek-kumar14.github.io/WeatherWise/",
    },
    {
      id: 2,
      title: "Facebook Clone UI",
      description:
        "Facebook Clone UI is a front-end design project that visually replicates the layout and interface of Facebook. It showcases the structure of a modern social media platform, including profile sections, posts, and navigation bars, serving as a static UI model without functional backend features.",
      image: movierecLogo,
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      github: "https://github.com/abhishek-kumar14/FacebookCloneDesign",
      webapp: "https://abhishek-kumar14.github.io/FacebookCloneDesign/",
    },
  ];  