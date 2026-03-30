export const portfolioData = {
  basics: {
    name: "Suyash Kumar Sharma",
    email: "sharmasuyash0505@gmail.com",
    phone: "8936816074",
    github: "https://github.com/suyash-SDE",
    linkedin: "https://www.linkedin.com/in/suyash05/",
    role: "Full Stack Software Engineer",
    summary: "Passionate about building scalable backend systems, robust web applications, and leveraging artificial intelligence to solve complex problems.",
  },
  skills: {
    Languages: ["Java", "Python", "C/C++", "JavaScript", "SQL", "Apex"],
    "Web & Backend": ["React.js", "Node.js", "Express.js", "REST APIs", "SOQL", "LWC", "Salesforce CRM"],
    "Technologies & Tools": ["AWS", "EC2", "VPC", "IAM", "DynamoDB", "S3", "SQS", "SNS", "Lambda", "Route53", "CloudFront", "CloudWatch", "EKS", "ECS", "EBS", "Elasticsearch", "Kubernetes", "Docker", "Kafka", "Linux", "Postman", "Git"],
    "Core CS": ["Data Structure & Algorithms", "OOP", "System Design", "Computer Network", "Operating System", "DBMS", "SDLC"]
  },
  about: [
    "I am a final-year B.Tech student at Chitkara University, Punjab, with a strong passion for technology, problem solving, and building real-world solutions. I have a solid foundation in Data Structures & Algorithms, Core Java, Python, SQL, Operating Systems, and DBMS, which enables me to approach problems with both analytical and practical perspectives. Alongside this, I have hands-on experience with web technologies such as HTML, CSS, JavaScript, React.js, Node.js, Git, and GitHub, and enjoy developing end-to-end applications.",
    "I have successfully completed a 6-month internship at Bajaj Finserv Health Limited, where I gained valuable industry exposure, worked in a professional development environment, and strengthened my understanding of scalable systems, collaboration, and production-level workflows. This experience helped me bridge the gap between academic concepts and real-world implementation.",
    "In addition, I have working knowledge of Cloud Computing (AWS), DevOps practices, Data Science, System Design, and Salesforce, and I actively explore emerging technologies to broaden my skill set. I am a curious, disciplined, and growth-oriented individual who values time management, dedication, and continuous learning.",
    "I aspire to contribute to impactful projects, grow as a technology professional, and build solutions that create meaningful value."
  ],
  experience: [
    {
      company: "Bajaj Finserv Health Limited",
      role: "Salesforce Developer Intern",
      date: "Aug 2025 - Jan 2026",
      achievements: [
        "Designed and deployed NPS (Net Promoter Score) automation using Apex triggers post-claims, policy servicing, and case closure; integrated survey data with Salesforce for centralized analytics.",
        "Reduced the cost involved in running custom reports service by more than 30% by devising an automated system that identified and disabled reports with no usage or empty data.",
        "Built automated NPS re-trigger logic with Apex and SOQL-based business rules, improving customer feedback response rates and data completeness.",
        "Collaborated with cross-functional teams to ensure seamless integration with cloud-based data storage and analytics systems (e.g., Amazon S3 and AWS Lambda) for scalable processing.",
        "Implemented FTR / NFTR (First Time Resolution) classification logic in Apex based on agent actions and system behavior, enabling data-driven service insights."
      ]
    }
  ],
  education: [
    {
      institution: "Chitkara University, Punjab",
      degree: "B.E. in Computer Science and Engineering",
      date: "June 2022 - Jun 2026",
      score: "CGPA: 7.74/10"
    }
  ],
  projects: [
    {
      title: "Meal Motion – Microservices-Based Food Delivery Platform",
      tech: ["Microservices", "RabbitMQ", "Socket.IO", "Docker", "Razorpay/Stripe", "Vercel"],
      achievements: [
        "Designed and developed a scalable food delivery platform using microservices architecture supporting customer, restaurant, rider, and admin roles.",
        "Built and managed 6 independent backend services (Auth, Restaurant, Rider, Admin, Realtime, Utils) ensuring modular system design.",
        "Implemented asynchronous communication using RabbitMQ for reliable event-driven workflows.",
        "Developed real-time features such as live order tracking and rider location updates using Socket.IO.",
        "Integrated payment gateways using Razorpay and Stripe for secure transactions.",
        "Containerized services using Docker and deployed backend on Render and frontend on Vercel."
      ]
    },
    {
      title: "Scalable Node.js 2-Tier Web Application Deployment on AWS VPC",
      tech: ["AWS", "Node.js", "DevOps", "EC2", "ALB", "ASG"],
      achievements: [
        "Architected and deployed a scalable Node.js 2-tier web application within a custom AWS VPC, ensuring secure and highly available infrastructure.",
        "Designed network architecture using public and private subnets, Internet Gateway, and NAT Gateway to enable secure communication and controlled outbound access.",
        "Deployed application layer on AWS EC2 instances running Node.js/Express.js, ensuring high availability and fault tolerance.",
        "Integrated Application Load Balancer (ALB) for traffic distribution and configured Auto Scaling Groups (ASG) for dynamic scaling based on demand.",
        "Utilized core AWS services including VPC, EC2, ALB, and ASG to build a production-ready cloud architecture."
      ]
    },
    {
      title: "VidQuery AI – YouTube RAG-Based Conversational Assistant",
      tech: ["RAG", "Python", "FAISS", "LangChain", "OpenAI API", "Node.js"],
      achievements: [
        "Developed a YouTube chatbot using Retrieval-Augmented Generation (RAG) for video transcript queries.",
        "Built a data pipeline to extract and preprocess YouTube transcripts, including chunking and cleaning.",
        "Implemented semantic search using embeddings and FAISS vector database.",
        "Integrated LangChain with LLMs (OpenAI API) for accurate, context-aware responses.",
        "Designed backend APIs using Python/Node.js for scalable low-latency query handling."
      ]
    }
  ],
  achievements: [
    "Solved 550+ DSA problems on LeetCode, demonstrating strong problem-solving skills.",
    "Earned LeetCode 100-Day Coding Badge for consistent problem solving.",
    "Led a team of 4 in an end-to-end ML project, achieving 80% prediction accuracy.",
    "Captain of cricket team; led team to victory in the Inter-College Championship."
  ]
};
