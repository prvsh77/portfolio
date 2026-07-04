// Image dimension ratios => 1.75
const projects = [
  {
    title: 'EyePay',
    note: 'Implemented real-time chatbot capabilities, integrated with speech recognition and text-to-speech Python-based voice and text assistant capable of real-time interaction and performing automated tasks like web search, file operations, YouTube search, and weather/news updates, Image generation,',
    imgDims: { width: '2496 ', height: '1427' },
    description:'A fintech platform designed for international remittances, digital wallet management, and transaction monitoring. Features AI-driven financial insights, recipient management, and modern analytics dashboards built with React and TypeScript.',
    image: '/projects/eyepay.jpg',
    // stack: ['python', 'OpenAI', 'Express', 'MongoDB'],
    links: {
      github: 'https://github.com/prvsh77/EyePay',
      live: 'https://eye-pay-eyepay.vercel.app/',
    },
  },
  {
    title: 'QuickBlog - AI',
    note: 'Integrated Google’s Gemini API to auto-generate SEO-friendly blog titles and descriptions based on the user’s content, reducing manual effort and improving content quality.',
    image: '/projects/prashblog.jpg',
    imgDims: { width: '1380', height: '788.5' },
    description: 'Integrated Google’s Gemini API to auto-generate SEO-friendly blog titles and descriptions based on the user’s content, reducing manual effort and improving content quality Enabled real-time content suggestions using AI, enhancing user creativity and speeding up the writing process.',
    // stack: ['React', 'Express',"GenAI","Gemini" ,"Redux","Mongodb"],
    links: {
      github: 'https://github.com/prvsh77/Blog-AI-1',
      live: 'https://blog-ai-1.vercel.app/',
    },
  },
  {
    title: 'DocMind AI',
    note: '',
    image: '/projects/docmind.jpg',
    imgDims: {
      width: '2377',
      height: '1358',
    },
    description: 'An AI document intelligence platform that transforms PDFs and images into searchable knowledge using OCR, vector embeddings, semantic search, and conversational AI. Built with FastAPI, React, ChromaDB, PostgreSQL, and Gemini AI.',
    // stack: ['React', 'Redux', 'TypeScript'],
    links: {
      github: 'https://github.com/prvsh77/DocMind-AI',
      live: 'https://doc-mind-ai-ashy.vercel.app/',
    }
  },
  {
    title: 'FinOps AI Copilot',
    note: 'Built a full-stack AI-powered financial intelligence platform that helps organizations analyze financial data, detect fraud, forecast cash flow, and generate executive insights. The application features a multi-agent AI architecture, Retrieval-Augmented Generation (RAG), JWT authentication, analytics dashboards, reporting, and real-time AI interactions. Developed with React, Node.js, and deployed on Vercel and Render.',
    image: '/projects/FinOps.png',
    imgDims: {
      width: '2337',
      height: '1335',
    },
    description: 'Built a full-stack AI-powered financial intelligence platform that helps organizations analyze financial data, detect fraud, forecast cash flow, and generate executive insights. The application features a multi-agent AI architecture, Retrieval-Augmented Generation (RAG), JWT authentication, analytics dashboards, reporting, and real-time AI interactions. Developed with React, Node.js, and deployed on Vercel and Render.',
    // stack: ['Webpack', 'JavaScript', 'TV Maze API'],
    links: {
      github: 'https://github.com/prvsh77/finops-ai-copilot',
      live: 'https://finops-ai-copilot.vercel.app/',
    },
  },
  {
    title: 'AI Code Review Assistant',
    note: 'Full-Stack AI Developer Platform • GitHub Integration • Multi-Agent AI • Automated Code Analysis',
    image: '/projects/AI_CODE.jpg',
    imgDims: {
      width: '2337',
      height: '1335',
    },
     description: 'An AI-powered code review platform that integrates with GitHub to analyze repositories, pull requests, and source code using multi-agent AI workflows. Features secure authentication, automated review generation, security analysis, and repository insights through a modern full-stack architecture.',
    // stack: ['Webpack', 'JavaScript'],
    links: {
      github: 'https://github.com/prvsh77/AI-Code-Review-Assistant',
      live: 'https://ai-code-review-assistant-2-gybr.onrender.com',
    },
  },
  /*{
    title: 'Fullstack Chat app',
    note: 'A fully functional to-do list. It utilises local storage, and the drag-and-drop API in saving, and reordering todos.',
    image: '/projects/chat.jpg',
    imgDims: {
      width: '2345',
      height: '1340',
    },
    description: 'Real-time full-stack chat application powered by WebSockets (e.g., Socket.IO). Supports one-on-one and group chats, typing indicators, read receipts, message history persistence, media/file sharing, user presence/online status, and authentication. Features optimistic UI updates, message delivery confirmations, searchable conversation history, and a responsive interface designed for scalability and low-latency messaging.',
    // stack: ['JavaScript', 'HTML5'],
    links: {
      // github: 'https://github.com/prvsh77/Todo-List',
      live: 'https://thriving-stroopwafel-fac534.netlify.app/',
    },
  },
  {
    title: 'Cpu scheduling visualizer',
    note: 'My first portfolio.',
    image: '/projects/cpu.jpg',
    imgDims: {
      width: '2751 ',
      height: '1572',
    },
     description: 'Interactive CPU scheduling visualizer demonstrating common scheduling algorithms (FCFS, SJF, SRTF, Priority, Round Robin). Allows custom process input (arrival/burst/priority), adjustable quantum, and step-through execution with animated Gantt chart updates. Displays per-process metrics (waiting time, turnaround time, response time), aggregate statistics, and side-by-side algorithm comparisons — useful for learning and teaching OS scheduling concepts.',
    // stack: ['React', 'TypeScript', 'Sass'],
    links: {
      github: 'https://github.com/prvsh77/cpu-scheduling',
      live: 'https://cpu-scheduler-checker.netlify.app/'
    }
  },
  //{
    //title: 'Linked list visualizer',
    //note: 'A web application that provides commercial and scientific space travel services.',
    //image: '/projects/linkedlist.jpg',
    //imgDims: {
      //width: '2835',
      //height: '1620'
    //},
    //description: 'Interactive linked-list visualizer supporting singly, doubly, and circular lists. Visualizes operations such as insert, delete, search, reverse, and traversal with animated pointer movements and node highlighting. Includes step/auto-play modes, index/value based operations, complexity indicators, and synchronized pseudocode to help users understand pointer manipulation and list invariants.',
    // stack: ['React', 'Redux', 'SpaceX API'],
    //links: {
      //github: 'https://github.com/prvsh77/LinkedList',
      //live: 'https://linked-list-indol.vercel.app/'
    //}
  //},*/
  
];

export type projectType = typeof projects[0];

export default projects
