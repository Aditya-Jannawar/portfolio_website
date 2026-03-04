import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        title: "Stock Advisor AI",
        description: "FastAPI backend for stock insights using RAG and Groq LLM. Provides market interpretation, forecasting explanations, and summary insights.",
        tags: ["FastAPI", "RAG", "Groq LLM", "PostgreSQL", "Azure"],
        links: { demo: "#", github: "https://github.com/Aditya-Jannawar/stock-advisor" },
    },
    {
        title: "X-Ray Report Generator",
        description: "Generative AI model (CNN-GRU Encoder-Decoder) converting X-ray images to diagnostic text reports with high consistency.",
        tags: ["TensorFlow", "CNN", "GRU", "Medical AI"],
        links: { demo: "#", github: "https://github.com/Aditya-Jannawar/Generative-AI-Model-for-X-Ray-Report-Generation-using-CNN-GRU-Encoder-Decoder" },
    },
    {
        title: "OCR Document Intelligence",
        description: "Automated structured field extraction system using OCR, Regex, and NLP, reducing manual processing effort by ~70%.",
        tags: ["OCR", "NLP", "Regex", "Automation"],
        links: { demo: "#", github: "#" },
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-dark relative">
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-colors overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 mb-6 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4">
                                    <a
                                        href={project.links.github}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Github size={20} />
                                    </a>
                                    <a
                                        href={project.links.demo}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div >
        </section >
    );
};

export default Projects;
