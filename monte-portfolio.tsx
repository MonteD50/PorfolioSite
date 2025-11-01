import React, { useState, useEffect } from 'react';
import { GraduationCap, Briefcase, Code, Mail, Linkedin, ChevronDown, ExternalLink, Database, Brain, BarChart3, Cpu, Globe, Newspaper, TrendingUp, Activity, FileText, Github, Zap, BookOpen, Smartphone } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const sections = ['hero', 'about', 'experience', 'education', 'projects', 'skills'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const experiences = [
    {
      title: "Drug Discovery Research Intern",
      company: "Denovo Sciences",
      period: "June 2024 - August 2024",
      description: "Implemented cutting-edge machine learning research for computational drug discovery and chemical synthesis prediction.",
      highlights: [
        "Implemented state-of-the-art research in drug discovery to predict chemical reaction yields",
        "Combined large language models (LLMs) with graph neural networks (GNNs) for hybrid molecular prediction approach",
        "Developed novel architecture integrating transformer-based models with molecular graph representations",
        "Applied deep learning to chemical reaction outcome prediction and synthesis planning",
        "Contributed to advancing AI-driven drug discovery methodologies"
      ]
    },
    {
      title: "Data Engineer",
      company: "Southern California Coastal Water Research Project",
      period: "Oct 2021 - Oct 2022",
      description: "Data engineer in the water quality technical team working on automation of data processing, cleaning, and analyzing tasks.",
      highlights: [
        "Implemented automated ETL pipeline for water flow data from remote servers",
        "Performed statistical analysis on water flow data using Python",
        "Designed and developed MySQL database schema for internal tasks",
        "Created Flask dynamic web UI for water flow visualization",
        "Deployed website to AWS server using Docker"
      ]
    },
    {
      title: "Data Science Intern - Cancer Research",
      company: "UC Irvine",
      period: "June 2022 - August 2022",
      description: "Exploring and modeling longitudinal data of patient symptom burden who suffer from Myeloproliferative neoplasms (MPN) cancer.",
      highlights: [
        "Modeled patient symptom burden with assigned response to lifestyle changes",
        "Applied advanced statistical methods to longitudinal healthcare data"
      ],
      link: "https://github.com/MonteD50/PorfolioSite/blob/main/Team_2_JEMMA_Reserach_Poster.pdf"
    }
  ];

  const education = [
    {
      degree: "PhD & M.A. in Statistics",
      school: "UC Santa Barbara",
      period: "Expected June 2028",
      gpa: "3.89",
      courses: [
        "Advanced Statistical Methods (A/A-/A-)",
        "Bayesian Inference (A)",
        "Statistical Machine Learning (A)",
        "Statistical Theory (A+/A+/A+)",
        "Probability Theory & Stochastic Processes (A/A/A)",
        "Time Series Analysis (B)",
        "Survival Analysis (A+)",
        "Statistical Data Science (A)"
      ],
      currentCourses: [
        "Causal Machine Learning",
        "Advanced Time Series",
        "Stochastic Calculus"
      ]
    },
    {
      degree: "B.S. in Computer Science",
      school: "California State University, Fullerton",
      period: "June 2023",
      gpa: "3.84",
      highlights: [
        "Data Structures & Algorithms",
        "Database Management",
        "Software Engineering",
        "Artificial Intelligence",
        "Operating Systems"
      ]
    },
    {
      degree: "B.A. in Mathematics (Statistics Concentration)",
      school: "California State University, Fullerton",
      period: "June 2023",
      gpa: "3.84",
      highlights: [
        "Linear Algebra",
        "Real Analysis",
        "Probability Theory",
        "Statistical Inference",
        "Mathematical Modeling"
      ]
    }
  ];

  const featuredProjects = [
    {
      title: "Automated Country News Reports",
      description: "Scalable NLP pipeline for automated news aggregation, ranking, and summarization across 223 countries with 6M+ total views.",
      tech: ["Python", "Web Scraping", "thenlper/gte-base", "BART", "Fine-tuned Ranking", "Docker", "NLP"],
      features: [
        "Professional web scraping from multiple news sources (Armenpress, ArmRadio, News.am)",
        "thenlper/gte-base text embeddings for semantic understanding and similarity",
        "Fine-tuned text model for intelligent news ranking and prioritization",
        "BART-based abstractive text summarization for concise article summaries",
        "Scalable architecture supporting automated reports for 223 countries",
        "Automated daily report generation with consistent formatting and citations"
      ],
      link: "https://www.reddit.com/r/armenia/comments/13m6bl0/daily_news_report_5192023/",
      status: "Active",
      metrics: {
        views: "6M+",
        countries: "223",
        frequency: "Daily"
      },
      icon: Newspaper
    },
    {
      title: "United Nations Voting Similarity Analysis",
      description: "Interactive Shiny web application analyzing UN voting patterns and country similarities using S-score metrics across years and topics.",
      tech: ["R", "Shiny", "Plotly", "Tidyverse", "Clustering", "Statistical Analysis"],
      features: [
        "Dynamic country-to-country voting similarity visualization",
        "Time series analysis of voting patterns from historical UN data",
        "Interactive world map with similarity scores",
        "Hierarchical clustering of countries based on voting behavior",
        "Topic and resolution filtering capabilities",
        "Real-time computation of S-score metrics"
      ],
      link: "https://3t891z-monte.shinyapps.io/UNVoting/",
      status: "Live",
      icon: Globe
    }
  ];

  const upcomingProjects = [
    {
      title: "Ovarian Cancer Survival Analysis",
      subtitle: "RMST Research • CSUF",
      description: "Statistical analysis examining survival time differences between Asian American sub-populations and Non-Hispanic White females with ovarian cancer",
      tech: ["R", "Survival Analysis", "RMST", "Kaplan-Meier", "Statistical Inference"],
      features: [
        "Analyzed 40,616 observations from SEER database with 31 variables",
        "Compared 9 Asian sub-populations using Restricted Mean Survival Time (RMST)",
        "Addressed Cox Proportional Hazards model assumption violations",
        "Controlled for confounding variables (age, tumor site, marital status)",
        "Generated Kaplan-Meier survival curves and statistical significance testing",
        "Identified significant survival differences in Southeast Asian and Hawaiian/Pacific Islander populations"
      ],
      highlights: [
        "Presented research poster at CSUF",
        "Collaborated with interdisciplinary research team",
        "Applied advanced survival analysis techniques"
      ],
      status: "Published",
      links: {
        poster: "https://github.com/MonteD50/Survival-Analysis-Cancer-Research/blob/main/Survival_poster_1.pdf",
        github: "https://github.com/MonteD50/Survival-Analysis-Cancer-Research/"
      }
    },
    {
      title: "Power Grid Reliability Analysis",
      subtitle: "NSF Research Internship • RUSIS@OSU",
      description: "Developed efficient algorithms to compute probability mass functions for power grid reliability modeling with component aging analysis",
      tech: ["R", "Probability Theory", "Algorithm Design", "Weibull Modeling", "Computational Statistics"],
      features: [
        "Developed three computational methods: Recursive, Moment Generating Functions, and Probability Generating Functions",
        "Final polynomial-based algorithm achieved 300+ forks computation in under 30 seconds",
        "Implemented Weibull aging model for time-dependent component failure rates",
        "Analyzed relationship between power grid topology (forks vs branches) and reliability",
        "Reduced computational complexity from exponential to near-linear time",
        "Published research paper with complete algorithm implementations in R"
      ],
      highlights: [
        "NSF Grant funded research (DMS-1731082)",
        "Collaborative research with 3 universities",
        "Achieved 50x+ speedup over baseline methods"
      ],
      status: "Published",
      links: {
        paper: "https://github.com/MonteD50/Power-Grid-Reliability-RUSIS/blob/main/RUSIS_Power_Grid_Reliability.pdf",
        github: "https://github.com/MonteD50/Power-Grid-Reliability-RUSIS/tree/main"
      }
    },
    {
      title: "ACMKC: Compact Associative Classification",
      subtitle: "Published in Mathematics Journal • MDPI",
      description: "Novel machine learning approach combining K-Modes clustering with association rule mining to create compact, interpretable classifiers with 71% rule reduction",
      tech: ["Python", "Association Rule Mining", "K-Modes Clustering", "FP-Growth", "Classification", "Data Mining"],
      features: [
        "Achieved 71 rules on average (best among state-of-the-art rule-learning algorithms)",
        "Maintained 80.0% classification accuracy while drastically reducing rule space",
        "Developed novel distance metric for binary vector representation of association rules",
        "Implemented silhouette score optimization for automatic cluster determination",
        "Evaluated on 13 UCI and Kaggle datasets with 10-fold cross-validation",
        "Outperformed DTNB, DT, CMAR by 10x in rule reduction on large datasets"
      ],
      highlights: [
        "Published in peer-reviewed Mathematics journal",
        "Co-authored with international research team",
        "Addresses rule explosion problem in data mining"
      ],
      status: "Published",
      links: {
        paper: "https://www.researchgate.net/publication/391327356_ACMKC_A_Compact_Associative_Classification_Model_Using_K-Modes_Clustering_with_Rule_Representations_by_Coverage",
        doi: "https://doi.org/10.3390/math11183978"
      }
    },
    {
      title: "Guess the Languages",
      subtitle: "2,700+ organic installs • iOS App",
      description: "Audio-based language identification game using native speaker recordings to challenge players to recognize languages from around the world",
      tech: ["Swift", "iOS Development", "Audio Processing", "UIKit", "Core Audio"],
      features: [
        "Hundreds of authentic audio clips from native speakers worldwide",
        "Three difficulty modes: Easy (multiple choice), Medium (more options), Hard (spell the language)",
        "Continental progression system with star-based achievements",
        "Covers languages from Europe, Asia, Africa, and beyond",
        "Educational gameplay that trains linguistic pattern recognition",
        "Progress tracking and level completion system"
      ],
      highlights: [
        "2,700+ organic downloads",
        "Featured on iOS App Store",
        "Educational & entertainment value"
      ],
      status: "Live",
      links: {
        appstore: "https://apps.apple.com/us/app/guess-the-languages/id6738758256"
      }
    },
    {
      title: "Fight Reflex: Boxing Defense",
      subtitle: "2,300+ organic installs • iOS App",
      description: "AI-powered boxing training app using computer vision and pose estimation to provide real-time feedback on defensive techniques",
      tech: ["Swift", "Core ML", "Vision Framework", "Pose Estimation", "Computer Vision", "AVFoundation"],
      features: [
        "Advanced AI-driven animated opponents with randomized punch combinations",
        "Real-time pose detection for blocks, slips, and ducks using device camera",
        "Instant visual and audio feedback on defensive technique timing",
        "Customizable difficulty levels with unpredictable jab, cross, hook, and uppercut patterns",
        "Detailed performance analytics and progress tracking",
        "No partner required - transforms any space into a training environment"
      ],
      highlights: [
        "2,300+ organic downloads",
        "Advanced computer vision algorithms",
        "Interactive fitness & training solution"
      ],
      status: "Live",
      links: {
        appstore: "https://apps.apple.com/us/app/fight-reflex-boxing-defense/id6746736757"
      }
    }
  ];

  const skills = {
    "Data Science & ML": ["Python", "R", "TensorFlow", "PyTorch", "Statistical Modeling", "Machine Learning"],
    "Data Engineering": ["SQL", "MySQL", "ETL Pipelines", "Docker"],
    "Web Development": ["HTML/CSS", "JavaScript", "PHP", "Flask", "Shiny"],
    "Programming": ["C++", "Java", "Swift"],
    "Tools & Other": ["Git", "AWS", "Data Visualization"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-700/50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            MD
          </div>
          <div className="flex gap-6">
            {['About', 'Experience', 'Education', 'Projects', 'Skills'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm transition-colors hover:text-blue-400 ${
                  activeSection === item.toLowerCase() ? 'text-blue-400' : 'text-slate-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-pulse" 
             style={{ animationDuration: '8s' }} />
        <div className="text-center z-10 space-y-8">
          <div className="inline-block">
            <h1 className="text-6xl md:text-8xl font-bold mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in">
              Monte Davityan
            </h1>
            <div className="h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full" />
          </div>
          <p className="text-2xl md:text-3xl text-slate-300 font-light">
            PhD Candidate in Statistics | Data Scientist | ML Engineer
          </p>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Transforming complex data into actionable insights through advanced statistical methods and machine learning
          </p>
          
          {/* Metrics Highlight */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-md rounded-2xl p-6 border border-blue-500/30 shadow-xl shadow-blue-500/10 min-w-[200px] transform hover:scale-105 transition-all">
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent mb-2">
                3.89
              </div>
              <div className="text-slate-300 font-medium">Graduate GPA</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur-md rounded-2xl p-6 border border-purple-500/30 shadow-xl shadow-purple-500/10 min-w-[200px] transform hover:scale-105 transition-all">
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-300 to-purple-500 bg-clip-text text-transparent mb-2">
                6M+
              </div>
              <div className="text-slate-300 font-medium">Project Views</div>
            </div>
            <div className="bg-gradient-to-br from-pink-500/20 to-pink-600/20 backdrop-blur-md rounded-2xl p-6 border border-pink-500/30 shadow-xl shadow-pink-500/10 min-w-[200px] transform hover:scale-105 transition-all">
              <div className="text-5xl font-bold bg-gradient-to-r from-pink-300 to-pink-500 bg-clip-text text-transparent mb-2">
                5K+
              </div>
              <div className="text-slate-300 font-medium">App Installs</div>
            </div>
          </div>

          <div className="flex gap-4 justify-center mt-8">
            <a href="mailto:montedavityan@ucsb.edu" 
               className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all transform hover:scale-105">
              <Mail size={20} />
              Contact
            </a>
            <a href="https://linkedin.com/in/monte-davityan" 
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all transform hover:scale-105">
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
        <button 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ChevronDown size={32} className="text-slate-400" />
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              I'm a PhD candidate in Statistics at UC Santa Barbara with a strong foundation in computer science and mathematics. 
              My work focuses on the intersection of statistical theory, machine learning, and practical data engineering.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              With experience spanning water quality research, cancer data analysis, power grid modeling, and sports analytics, 
              I bring a versatile approach to solving complex data challenges. I'm passionate about building robust, scalable 
              solutions that bridge theoretical statistics with real-world applications.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <div key={idx} 
                   className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all hover:shadow-2xl hover:shadow-blue-500/10 transform hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <Briefcase className="text-blue-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                        <p className="text-blue-400 text-lg mb-2">{exp.company}</p>
                        <p className="text-slate-400 text-sm">{exp.period}</p>
                      </div>
                      {exp.link && (
                        <a href={exp.link}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all transform hover:scale-105 text-sm">
                          <FileText size={18} />
                          View Poster
                        </a>
                      )}
                    </div>
                    <p className="text-slate-300 mb-4">{exp.description}</p>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-400">
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} 
                   className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-purple-500/50 transition-all hover:shadow-2xl hover:shadow-purple-500/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-500/10 rounded-lg">
                    <GraduationCap className="text-purple-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-1">{edu.degree}</h3>
                    <p className="text-purple-400 text-lg mb-2">{edu.school}</p>
                    <div className="flex gap-4 text-sm text-slate-400 mb-4">
                      <span>{edu.period}</span>
                      <span>•</span>
                      <span>GPA: {edu.gpa}</span>
                    </div>
                    {edu.courses && (
                      <div>
                        <p className="text-slate-300 font-semibold mb-2">Selected Coursework:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {edu.courses.map((course, i) => (
                            <div key={i} className="text-slate-400 text-sm flex items-center gap-2">
                              <span className="text-purple-400">→</span>
                              {course}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {edu.currentCourses && (
                      <div className="mt-4">
                        <p className="text-slate-300 font-semibold mb-2">Current Courses (Fall 2025):</p>
                        <div className="flex flex-wrap gap-2">
                          {edu.currentCourses.map((course, i) => (
                            <span key={i} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {edu.highlights && (
                      <div>
                        <p className="text-slate-300 font-semibold mb-2">Core Areas:</p>
                        <div className="flex flex-wrap gap-2">
                          {edu.highlights.map((highlight, i) => (
                            <span key={i} className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-sm">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Projects
          </h2>
          
          {/* Featured Project */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-blue-400 flex items-center gap-2">
              Featured Projects
            </h3>
            <div className="space-y-8">
              {featuredProjects.map((project, idx) => {
                const IconComponent = project.icon;
                return (
                  <div key={idx} className={`bg-gradient-to-br ${idx === 0 ? 'from-purple-500/20 to-pink-500/20 border-purple-500/50' : 'from-blue-500/20 to-purple-500/20 border-blue-500/50'} backdrop-blur-sm rounded-2xl p-8 border shadow-2xl ${idx === 0 ? 'shadow-purple-500/20' : 'shadow-blue-500/20'}`}>
                    <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`p-3 ${idx === 0 ? 'bg-purple-500/20' : 'bg-blue-500/20'} rounded-lg`}>
                          <IconComponent className={idx === 0 ? 'text-purple-400' : 'text-blue-400'} size={32} />
                        </div>
                        <div>
                          <h4 className="text-3xl font-bold text-white mb-2">{project.title}</h4>
                          <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                            {project.status}
                          </span>
                        </div>
                      </div>
                      <a href={project.link}
                         target="_blank"
                         rel="noopener noreferrer"
                         className={`flex items-center gap-2 px-6 py-3 ${idx === 0 ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'} rounded-lg transition-all transform hover:scale-105 whitespace-nowrap`}>
                        {idx === 0 ? 'View Example' : 'View Live'} <ExternalLink size={18} />
                      </a>
                    </div>
                    
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                          <div className={`text-3xl font-bold ${idx === 0 ? 'text-purple-400' : 'text-blue-400'} mb-1`}>{project.metrics.views}</div>
                          <div className="text-slate-400 text-sm">Total Views</div>
                        </div>
                        <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                          <div className={`text-3xl font-bold ${idx === 0 ? 'text-purple-400' : 'text-blue-400'} mb-1`}>{project.metrics.countries}</div>
                          <div className="text-slate-400 text-sm">Countries</div>
                        </div>
                        <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                          <div className={`text-3xl font-bold ${idx === 0 ? 'text-purple-400' : 'text-blue-400'} mb-1`}>{project.metrics.frequency}</div>
                          <div className="text-slate-400 text-sm">Updates</div>
                        </div>
                      </div>
                    )}
                    
                    <p className="text-slate-300 text-lg mb-6">{project.description}</p>
                    
                    <div className="mb-6">
                      <p className="text-slate-300 font-semibold mb-3">Key Features:</p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-300">
                            <span className={idx === 0 ? 'text-purple-400' : 'text-blue-400'}>✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <p className="text-slate-400 text-sm font-semibold mb-2">Technologies:</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-slate-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Projects */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-purple-400">Additional Projects</h3>
            <div className="grid grid-cols-1 gap-6">
              {upcomingProjects.map((project, idx) => (
                <div key={idx} className="w-full">
                  {project.features ? (
                    // Detailed project card
                    <div className={`bg-gradient-to-br ${
                      idx === 0 ? 'from-emerald-500/20 to-teal-500/20 border-emerald-500/50 shadow-emerald-500/20' : 
                      idx === 1 ? 'from-amber-500/20 to-orange-500/20 border-amber-500/50 shadow-amber-500/20' :
                      idx === 2 ? 'from-indigo-500/20 to-violet-500/20 border-indigo-500/50 shadow-indigo-500/20' :
                      idx === 3 ? 'from-cyan-500/20 to-blue-500/20 border-cyan-500/50 shadow-cyan-500/20' :
                      'from-rose-500/20 to-pink-500/20 border-rose-500/50 shadow-rose-500/20'
                    } backdrop-blur-sm rounded-2xl p-8 border shadow-2xl`}>
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 ${
                          idx === 0 ? 'bg-emerald-500/20' : 
                          idx === 1 ? 'bg-amber-500/20' :
                          idx === 2 ? 'bg-indigo-500/20' :
                          idx === 3 ? 'bg-cyan-500/20' :
                          'bg-rose-500/20'
                        } rounded-lg`}>
                          {idx === 0 ? (
                            <Activity className="text-emerald-400" size={32} />
                          ) : idx === 1 ? (
                            <Zap className="text-amber-400" size={32} />
                          ) : idx === 2 ? (
                            <BookOpen className="text-indigo-400" size={32} />
                          ) : (
                            <Smartphone className={idx === 3 ? 'text-cyan-400' : 'text-rose-400'} size={32} />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between flex-wrap gap-4">
                            <div>
                              <h4 className="text-2xl font-bold text-white mb-2">{project.title}</h4>
                              <p className={`${
                                idx === 0 ? 'text-emerald-400' : 
                                idx === 1 ? 'text-amber-400' :
                                idx === 2 ? 'text-indigo-400' :
                                idx === 3 ? 'text-cyan-400' :
                                'text-rose-400'
                              } text-lg mb-2`}>{project.subtitle}</p>
                              {project.status && (
                                <span className={`inline-block px-3 py-1 ${
                                  project.status === 'Live' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                                } rounded-full text-sm`}>
                                  {project.status}
                                </span>
                              )}
                            </div>
                            {project.links && (
                              <div className="flex gap-3 flex-wrap">
                                {project.links.appstore && (
                                  <a href={project.links.appstore}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     className={`flex items-center gap-2 px-5 py-2.5 ${
                                       idx === 3 ? 'bg-cyan-600 hover:bg-cyan-700' :
                                       idx === 4 ? 'bg-rose-600 hover:bg-rose-700' :
                                       'bg-slate-600 hover:bg-slate-700'
                                     } rounded-lg transition-all transform hover:scale-105 text-sm`}>
                                    <ExternalLink size={18} />
                                    App Store
                                  </a>
                                )}
                                {project.links.poster && (
                                  <a href={project.links.poster}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     className={`flex items-center gap-2 px-5 py-2.5 ${
                                       idx === 0 ? 'bg-emerald-600 hover:bg-emerald-700' : 
                                       idx === 1 ? 'bg-amber-600 hover:bg-amber-700' :
                                       'bg-indigo-600 hover:bg-indigo-700'
                                     } rounded-lg transition-all transform hover:scale-105 text-sm`}>
                                    <FileText size={18} />
                                    View Poster
                                  </a>
                                )}
                                {project.links.paper && (
                                  <a href={project.links.paper}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     className={`flex items-center gap-2 px-5 py-2.5 ${
                                       idx === 0 ? 'bg-emerald-600 hover:bg-emerald-700' : 
                                       idx === 1 ? 'bg-amber-600 hover:bg-amber-700' :
                                       'bg-indigo-600 hover:bg-indigo-700'
                                     } rounded-lg transition-all transform hover:scale-105 text-sm`}>
                                    <FileText size={18} />
                                    View Paper
                                  </a>
                                )}
                                {project.links.doi && (
                                  <a href={project.links.doi}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     className="flex items-center gap-2 px-5 py-2.5 bg-slate-600 hover:bg-slate-500 rounded-lg transition-all transform hover:scale-105 text-sm">
                                    <ExternalLink size={18} />
                                    DOI
                                  </a>
                                )}
                                {project.links.github && (
                                  <a href={project.links.github}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     className="flex items-center gap-2 px-5 py-2.5 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all transform hover:scale-105 text-sm">
                                    <Github size={18} />
                                    GitHub
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-slate-300 text-lg mb-6">{project.description}</p>
                      
                      {project.features && (
                        <div className="mb-6">
                          <p className="text-slate-300 font-semibold mb-3">{
                            idx === 0 ? 'Research Highlights:' : 
                            idx === 1 ? 'Key Achievements:' : 
                            idx === 2 ? 'Research Contributions:' :
                            'Key Features:'
                          }</p>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {project.features.map((feature, i) => (
                              <li key={i} className="flex items-start gap-2 text-slate-300">
                                <span className={`${
                                  idx === 0 ? 'text-emerald-400' : 
                                  idx === 1 ? 'text-amber-400' :
                                  idx === 2 ? 'text-indigo-400' :
                                  idx === 3 ? 'text-cyan-400' :
                                  'text-rose-400'
                                } mt-1`}>✓</span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {project.highlights && (
                        <div className="mb-6">
                          <p className="text-slate-300 font-semibold mb-3">Key Achievements:</p>
                          <div className="flex flex-wrap gap-3">
                            {project.highlights.map((highlight, i) => (
                              <span key={i} className={`px-4 py-2 ${
                                idx === 0 ? 'bg-emerald-500/20 text-emerald-300' : 
                                idx === 1 ? 'bg-amber-500/20 text-amber-300' :
                                idx === 2 ? 'bg-indigo-500/20 text-indigo-300' :
                                idx === 3 ? 'bg-cyan-500/20 text-cyan-300' :
                                'bg-rose-500/20 text-rose-300'
                              } rounded-lg text-sm`}>
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {project.tech && (
                        <div>
                          <p className="text-slate-400 text-sm font-semibold mb-2">Technologies & Methods:</p>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech, i) => (
                              <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-slate-300">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    // Simple project card (for others)
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/10">
                      <h4 className="text-xl font-bold text-white mb-2">{project.title}</h4>
                      <p className="text-purple-400 text-sm mb-3">{project.subtitle}</p>
                      <p className="text-slate-400">{project.description}</p>
                      <div className="mt-4 text-slate-500 text-sm italic">Details coming soon...</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, skillList], idx) => (
              <div key={idx} 
                   className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10">
                <div className="flex items-center gap-3 mb-4">
                  {category.includes('Data Science') && <Brain className="text-blue-400" size={24} />}
                  {category.includes('Engineering') && <Database className="text-purple-400" size={24} />}
                  {category.includes('Web') && <Globe className="text-green-400" size={24} />}
                  {category.includes('Programming') && <Code className="text-pink-400" size={24} />}
                  {category.includes('Tools') && <Cpu className="text-yellow-400" size={24} />}
                  <h3 className="text-xl font-bold text-white">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-slate-300 hover:bg-slate-600/50 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-slate-700/50 bg-slate-900/50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center gap-6 mb-6">
            <a href="mailto:montedavityan@ucsb.edu" 
               className="text-slate-400 hover:text-blue-400 transition-colors">
              <Mail size={24} />
            </a>
            <a href="https://linkedin.com/in/monte-davityan"
               target="_blank"
               rel="noopener noreferrer"
               className="text-slate-400 hover:text-blue-400 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
          <p className="text-slate-500">
            © 2025 Monte Davityan. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}