import StoryCard from '@/components/storyCard/StotyCard';
import Title from '@/components/Title/Title';
import React from 'react';

const Stories = () => {
      const devStories = [
            
                  {
                        "id": 1,
                        "name": "Rahim Ahmed",
                        "designation": "Frontend Developer",
                        "company": "TechWave Ltd.",
                        "experience": "2 years",
                        "skills": ["HTML", "CSS", "JavaScript", "React"],
                        "story": "Started as a self-taught developer and built multiple freelance projects.",
                        "about": "Passionate frontend developer focused on user-friendly UI design.",
                        "image": "https://randomuser.me/api/portraits/men/1.jpg"
                  },
                  {
                        "id": 2,
                        "name": "Karim Hasan",
                        "designation": "Backend Developer",
                        "company": "CodeNest",
                        "experience": "3 years",
                        "skills": ["Node.js", "Express", "MongoDB"],
                        "story": "Worked in startups and scaled backend systems.",
                        "about": "Backend engineer who loves building scalable APIs.",
                        "image": "https://randomuser.me/api/portraits/men/2.jpg"
                  },
                  {
                        "id": 3,
                        "name": "Nusrat Jahan",
                        "designation": "UI/UX Designer",
                        "company": "Creative Studio",
                        "experience": "4 years",
                        "skills": ["Figma", "Adobe XD", "User Research"],
                        "story": "Designed 50+ mobile apps with great user experience.",
                        "about": "Creative designer who focuses on user-centered design.",
                        "image": "https://randomuser.me/api/portraits/women/3.jpg"
                  },
                  {
                        "id": 4,
                        "name": "Tanvir Islam",
                        "designation": "Full Stack Developer",
                        "company": "DevSolutions",
                        "experience": "5 years",
                        "skills": ["React", "Node.js", "MongoDB", "Firebase"],
                        "story": "Built full-stack applications for international clients.",
                        "about": "Versatile developer handling both frontend and backend.",
                        "image": "https://randomuser.me/api/portraits/men/4.jpg"
                  },
                  {
                        "id": 5,
                        "name": "Sadia Rahman",
                        "designation": "Software Engineer",
                        "company": "BrainTech",
                        "experience": "3 years",
                        "skills": ["Java", "Spring Boot", "MySQL"],
                        "story": "Started career in corporate and grew into backend expert.",
                        "about": "Software engineer focused on enterprise applications.",
                        "image": "https://randomuser.me/api/portraits/women/5.jpg"
                  },
                  {
                        "id": 6,
                        "name": "Mahmudul Hasan",
                        "designation": "DevOps Engineer",
                        "company": "CloudNet",
                        "experience": "4 years",
                        "skills": ["Docker", "Kubernetes", "AWS"],
                        "story": "Automated deployment pipelines for multiple companies.",
                        "about": "DevOps engineer ensuring smooth CI/CD pipelines.",
                        "image": "https://randomuser.me/api/portraits/men/6.jpg"
                  },
                  {
                        "id": 7,
                        "name": "Farzana Akter",
                        "designation": "Mobile App Developer",
                        "company": "Appify",
                        "experience": "2.5 years",
                        "skills": ["Flutter", "Dart", "Firebase"],
                        "story": "Developed cross-platform apps with high performance.",
                        "about": "Mobile developer focused on modern UI and performance.",
                        "image": "https://randomuser.me/api/portraits/women/7.jpg"
                  },
                  {
                        "id": 8,
                        "name": "Jahidul Islam",
                        "designation": "QA Engineer",
                        "company": "SoftTest",
                        "experience": "3 years",
                        "skills": ["Manual Testing", "Automation", "Selenium"],
                        "story": "Ensured quality of large-scale applications.",
                        "about": "QA engineer passionate about bug-free software.",
                        "image": "https://randomuser.me/api/portraits/men/8.jpg"
                  },
                  {
                        "id": 9,
                        "name": "Mehedi Hasan",
                        "designation": "Data Analyst",
                        "company": "DataInsights",
                        "experience": "2 years",
                        "skills": ["Python", "Pandas", "Power BI"],
                        "story": "Analyzed business data to improve decision making.",
                        "about": "Data analyst who turns data into insights.",
                        "image": "https://randomuser.me/api/portraits/men/9.jpg"
                  },
                  {
                        "id": 10,
                        "name": "Rima Sultana",
                        "designation": "Product Manager",
                        "company": "InnovateX",
                        "experience": "5 years",
                        "skills": ["Product Strategy", "Agile", "Scrum"],
                        "story": "Led multiple successful product launches.",
                        "about": "Product manager focused on delivering value to users.",
                        "image": "https://randomuser.me/api/portraits/women/10.jpg"
                  }
            ];
      return (
            <div>
                  <Title>welcome to the stories page. </Title>
                  <div className="grid md:grid-cols-3 gap-6 mt-6 p-5">
                        {
                              devStories.map(story => (
                                    <StoryCard key={story.id} story={story} />
                              ))
                        }
                  </div>
            </div>
      );
};

export default Stories;