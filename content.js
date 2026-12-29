// EDIT ME. Every word on the site lives here.
// Each section is a strip on the menu, and each item is a strip inside it.
//   t title   m short tag   n headline   l line under it   d dates   p paragraph
//   b bullets   chips small tags   see [label, section, item number]   links [label, address]
// After an edit, run: node build.js   (it refreshes the plain resume in index.html)
const ME = {
  name: 'Aryan Janolkar',
  role: 'Data/ML Engineer, Amazon',
  intro: "I'm a Data/ML Engineer at Amazon in Seattle, working on LLM analytics agents and data platforms.",
  proof: ['I build ', 'AI agents', ' that turn massive data into ', 'answers people can act on'],
  links: [['LinkedIn', 'https://www.linkedin.com/in/aryan-janolkar/'], ['GitHub', 'https://github.com/Ajzboss'], ['ajano3191@g.ucla.edu', 'mailto:ajano3191@g.ucla.edu']]
};
const SECTIONS = [
{ id: 'experience', t: 'Experience', m: '8 roles', hint: 'Newest first. Tap a role to open it.', items: [
  { t: 'Data/ML Engineer, Amazon', m: 'Now', d: 'May 2026 - Present, Seattle, WA', n: '27 days to 1 day', l: 'from GA to reporting', b: ["Built a revenue-band transition forecasting model for AgentCore's S-Team goal, finding actions that hit it 3 months sooner", 'Transformed AgentCore reporting to self-service LLM analytics agents, scaling to 100s of PMs, GTM and account teams across 10 primitives and 30+ metrics', 'Rebuilt AgentCore exec reports with standardized AWS powered data layers, cutting time from GA to reporting from 27 days to 1 day'], chips: ['LLM agents', 'AWS', 'Forecasting'] },
  { t: 'Software Engineer, Visa', m: '2025', d: 'September 2025 - May 2026, Austin, TX', n: '700K+ rows per hour', l: 'at 99.999% availability', b: ['Architected a natural-language-to-DB query and insights pipeline powered by a multi-model agentic MCP server', 'Created an MCP/API service for big data analysis via asynchronous querying of Splunk, MySQL and Hadoop, serving 700K+ rows per hour at 99.999% availability'], chips: ['MCP', 'Splunk', 'MySQL', 'Hadoop'] },
  { t: 'Data Engineering Intern, Amazon', m: '2025', d: 'June 2025 - September 2025, Seattle, WA', n: '500+ GB daily', l: 'through one event-driven data service', b: ['Engineered a unified monitoring and alerting system for Prime ML recommendation models, reducing analysis time 80%', 'Architected an event-driven data service processing 500+ GB daily within a 1-day SLA, plus a cloud-native pipeline on AWS Lambda, QuickSight, and S3'], chips: ['AWS Lambda', 'QuickSight', 'S3'] },
  { t: 'Machine Learning Engineering Intern', m: '2024', d: 'June 2024 - September 2024', n: '8.2 billion data points', l: 'queried 100x faster than the SQL solution', b: ['Created Graph Neural Network that automatically identifies fraud among 1,000,000+ credit card applications', 'Developed NoSQL Neo4j ETL job to query 8.2 billion data points from Hadoop Cluster, 100x faster than SQL solution', 'Designed and implemented a modular ML pipeline with integrated testbed, PySpark pre-processing, data visualization, and containerization', 'Integrated WandB/Ray hyperparameter tuning/logging, and complex pre/post-processing systems, improving accuracy by 25%', 'Incorporated distributed training, parallelization, and CUDA integration into training loop, causing 30x speedup'], chips: ['Graph Neural Networks', 'Neo4j', 'PySpark', 'CUDA'] },
  { t: 'Machine Learning Researcher', m: '2023', d: 'May 2023 - May 2024', n: 'ICLR paper', l: 'on what diffusion models memorize', b: ['Authored paper proving diffusion models tend to memorize outliers late for ICLR Austria'], chips: ['Diffusion models'] },
  { t: 'Artificial Intelligence Team Lead', m: '2023', d: 'September 2023 - December 2023', n: 'RNA structure', l: 'predicted with a transformer model', b: ['Collaborated on transformer model architecture design for RNA structure prediction'], chips: ['Transformers'] },
  { t: 'Software Engineer Intern, StackBaker', m: '2023', d: 'May 2023 - September 2023', n: '80% accuracy', l: 'from a multi-modal ensemble classifier', b: ['Developed multi-modal ensemble classifier (1D CNN, RNN, Transformer) with 80% accuracy'], chips: ['CNN', 'RNN', 'Transformer'] },
  { t: 'Software Engineer Intern - Project Head', m: '2019', d: 'November 2019 - September 2022', n: '600+ NGOs', l: 'on one networking website', b: ['Spearheaded 4-developer team to build networking website for 600+ NGOs, increasing traffic by 130%'], chips: ['Team of 4'] }
] },
{ id: 'projects', t: 'Projects', m: '5 builds', hint: 'Tap a project to see how it works.', items: [
  { t: 'Stanford Ribonanza RNA Folding AI', m: 'AI', n: 'Team lead', l: 'on a transformer for RNA structure prediction', b: ['Transformer architecture for RNA structure prediction'], see: [['See the role', 'experience', 5]] },
  { t: 'Diffusion model memorization', m: 'Research', n: 'Outliers last', l: 'is how diffusion models memorize', b: ['Paper showing diffusion models memorize outliers in later training stages'], see: [['See the role', 'experience', 4]] },
  { t: 'Amazon Product Classification', m: 'ML', n: '10 categories', l: "predicted from a product's image or text", b: ['Compared image models (CNN, CNN with Inception) with text models (1D CNN, LSTM, Transformer encoder)', 'Combined the models with weighted averaging and with a meta-model trained on their outputs', 'Image models in TensorFlow, text models in PyTorch'], chips: ['TensorFlow', 'PyTorch'], links: [['Open the code', 'https://github.com/Ajzboss/amazon-product-classification']] },
  { t: 'Super Peach Sisters', m: 'Game', n: '2D platformer', l: 'written in C++', b: ['Three lives, multiple levels, and a rescue at the end of the last one', 'Stars give invincibility, mushrooms give higher jumps, and flowers give fireballs'], chips: ['C++'], links: [['Open the code', 'https://github.com/Ajzboss/Super-Peach-Sisters-Game']] },
  { t: 'TicketMaster encrypted file database', m: 'Backend', n: 'Backend lead', l: 'on a team of 6', b: ['Custom encrypted file storage'] }
] },
{ id: 'skills', t: 'Skills', m: 'What I use', hint: 'Tap a group to see where I used it.', items: [
  { t: 'Languages', m: '5', chips: ['Python', 'Java', 'C/C++', 'JavaScript', 'SQL'], see: [['Python: Amazon Product Classification', 'projects', 2], ['C++: Super Peach Sisters', 'projects', 3], ['SQL: MySQL at Visa', 'experience', 1]] },
  { t: 'Data platforms', m: '4', chips: ['AWS', 'Apache Spark', 'Docker', 'Hadoop'], see: [['AWS: Data Engineering Intern, Amazon', 'experience', 2], ['Spark: Machine Learning Engineering Intern', 'experience', 3], ['Hadoop: Software Engineer, Visa', 'experience', 1]] },
  { t: 'Machine learning', m: '4', chips: ['PyTorch', 'TensorFlow', 'Neo4j', 'CUDA'], see: [['PyTorch and TensorFlow: Amazon Product Classification', 'projects', 2], ['Neo4j and CUDA: Machine Learning Engineering Intern', 'experience', 3]] },
  { t: 'Web', m: '3', chips: ['React', 'Node.js', 'GraphQL'] },
  { t: 'What I build most', m: '3', chips: ['Data pipelines', 'LLM agents', 'MCP services'], see: [['Data pipelines: Data Engineering Intern, Amazon', 'experience', 2], ['LLM agents: Data/ML Engineer, Amazon', 'experience', 0], ['MCP services: Software Engineer, Visa', 'experience', 1]] }
] },
{ id: 'education', t: 'Education', m: 'UT Austin, UCLA', hint: 'Tap a school to see more.', items: [
  { t: 'University of Texas at Austin', m: 'Now', d: 'September 2025 - June 2027', n: "Master's", l: 'Computer Science, Artificial Intelligence / Machine Learning', p: 'Courses I took here:', b: ['Reinforcement Learning: bandits, dynamic programming, temporal-difference learning, policy gradients', 'Case Studies in Machine Learning: real-world datasets, data preparation, model tuning'] },
  { t: 'University of California, Los Angeles', m: '2025', d: 'September 2021 - June 2025', n: "Bachelor's", l: 'Computer Science', p: 'Courses I took here:', b: ['Operating Systems: processes, memory, file systems', 'Computer Networking: protocols, architectures, security', 'Artificial Intelligence and Deep Learning: neural networks, language processing', 'Distributed Systems: consistency, fault tolerance, scalability', 'Data Structures and Algorithms: arrays, linked lists, trees, sorting', 'Applied Numerical Computation: numerical methods, optimization', 'Software Engineering: development methods, project management', 'Natural Language Processing: text analysis, sentiment analysis'] }
] },
{ id: 'about', t: 'About', m: 'Who I am', hint: 'The person behind the resume.', items: [
  { t: 'What I do', m: 'Work', p: "I'm a Data/ML Engineer at Amazon in Seattle, working on LLM analytics agents and data platforms. I'm also studying for a master's in Computer Science (AI/ML) at UT Austin, after a bachelor's at UCLA.", see: [['See my experience', 'experience', 0]] },
  { t: 'Dungeons and Dragons', m: 'Play', p: 'I build data and ML systems, and I still love Dungeons and Dragons. Two one-shots from my table:', b: ["MouseGuard's Return Of The Owls", 'The Shore Of Dreams'] },
  { t: 'Game development', m: 'Make', p: 'I love making games too. Super Peach Sisters is a 2D platformer I wrote in C++.', see: [['See the game', 'projects', 3]] },
  { t: 'Ask me about', m: 'Talk', chips: ['Hip hop dance', 'Dungeons and Dragons', 'Anime and manga', 'Fighting games'] }
] },
{ id: 'contact', t: 'Contact', m: 'Say hi', hint: 'Pick whichever is easiest for you.', contact: 1, items: [] }
];
if (typeof module !== 'undefined') module.exports = { ME, SECTIONS };
