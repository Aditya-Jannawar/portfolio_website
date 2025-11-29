import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const About = () => {
    const experiences = [
        {
            role: "Software Development Engineer — AI/Backend",
            company: "DSSWORLD Pvt Ltd, Pune",
            period: "02/2025 – Present",
            description: [
                "Engineered multiple ML/GenAI microservices using FastAPI/Flask, enabling 30–50% faster integration.",
                "Designed and deployed RAG pipelines improving search accuracy by ~45%.",
                "Built agentic LLM automation flows reducing manual effort by ~60%.",
                "Optimized SQL queries and backend logic, reducing inference latency by ~80%.",
            ],
        },
        {
            role: "Data Science Intern — AI/ML & NLP",
            company: "DSSWORLD Pvt Ltd, Pune",
            period: "07/2024 – 01/2025",
            description: [
                "Built LLM-powered NLP classification & entity extraction pipelines, improving accuracy by ~20%.",
                "Developed Flask-based ML inference APIs reducing manual processing from minutes to seconds.",
                "Performed large-scale data cleaning reducing dataset inconsistencies by ~35%.",
            ],
        },
        {
            role: "Web Development Intern",
            company: "AppBell Technologies, Pune",
            period: "01/2024 – 06/2024",
            description: [
                "Built reusable React components and ensured integration with backend services.",
                "Optimized UI performance and API-dependent rendering logic.",
            ],
        },
    ];

    return (
        <section id="about" className="py-20 bg-dark relative">
            <div className="max-w-7xl mx-auto px-6">
                {/* Professional Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        About <span className="text-primary">Me</span>
                    </h2>
                    <p className="text-lg text-gray-300 leading-relaxed">
                        AI/GenAI Engineer with ~2 years of experience in Python ML development, LLM workflows, RAG pipelines, agentic automation, and enterprise AI integrations. Strong in backend engineering (Flask/FastAPI), Solr search optimization, SQL data pipelines, and building deployable ML microservices. Experienced collaborating with data scientists, engineers, and product teams to build scalable AI features and automation workflows.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Experience */}
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <Briefcase className="text-primary" size={32} />
                            <h3 className="text-3xl font-bold text-white">Experience</h3>
                        </div>
                        <div className="space-y-12">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="relative pl-8 border-l-2 border-white/10"
                                >
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-dark border-2 border-primary rounded-full" />
                                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                                    <p className="text-primary font-medium mb-2">{exp.company}</p>
                                    <p className="text-sm text-gray-500 mb-4">{exp.period}</p>
                                    <ul className="space-y-2">
                                        {exp.description.map((item, i) => (
                                            <li key={i} className="text-gray-400 text-sm leading-relaxed">
                                                • {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education & Achievements */}
                    <div className="space-y-16">
                        {/* Education */}
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <GraduationCap className="text-secondary" size={32} />
                                <h3 className="text-3xl font-bold text-white">Education</h3>
                            </div>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="bg-white/5 p-6 rounded-xl border border-white/10"
                            >
                                <h4 className="text-xl font-bold text-white">B.Tech</h4>
                                <p className="text-secondary">Vishwakarma Institute of Technology, Pune</p>
                                <p className="text-gray-400 mt-2">2021 – 2024</p>
                                <p className="text-gray-300 mt-2 font-medium">CGPA: 8.12</p>
                            </motion.div>
                        </div>

                        {/* Achievements */}
                        <div>
                            <div className="flex items-center gap-4 mb-8">
                                <Award className="text-yellow-500" size={32} />
                                <h3 className="text-3xl font-bold text-white">Achievements</h3>
                            </div>
                            <div className="space-y-6">
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    viewport={{ once: true }}
                                    className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-yellow-500/50 transition-colors"
                                >
                                    <h4 className="text-lg font-bold text-white mb-2">Patent Filed</h4>
                                    <p className="text-gray-300">IoT-enabled Obstacle Detection Smartcap for Visually Impaired</p>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    viewport={{ once: true }}
                                    className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-yellow-500/50 transition-colors"
                                >
                                    <h4 className="text-lg font-bold text-white mb-2">Patent Filed</h4>
                                    <p className="text-gray-300">AvakariKa: Household Waste Segregator & Composter (ID: 202321070499)</p>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
