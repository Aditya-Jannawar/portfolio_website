import React from "react";
import { motion } from "framer-motion";

const skills = [
    {
        category: "Python & AI/ML",
        items: ["Python", "Pandas", "Scikit-learn", "TensorFlow/Keras", "PyTorch", "NumPy"],
    },
    {
        category: "GenAI & LLM",
        items: ["OpenAI API", "Hugging Face", "LangChain", "RAG Pipelines", "Agentic AI", "Groq"],
    },
    {
        category: "NLP & Deep Learning",
        items: ["Transformers", "BERT/GPT", "Embeddings", "OCR", "CNN-GRU", "Tokenization"],
    },
    {
        category: "Backend & Tools",
        items: ["FastAPI", "Flask", "SQL/NoSQL", "Docker", "Solr", "Git/GitHub"],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-dark relative overflow-hidden">
            {/* Background decoration */}

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center md:text-left"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Technical <span className="text-secondary">Arsenal</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-secondary to-primary rounded-full mx-auto md:mx-0" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-primary mb-6 border-b border-white/10 pb-2">
                                {skillGroup.category}
                            </h3>
                            <ul className="space-y-3">
                                {skillGroup.items.map((item) => (
                                    <li key={item} className="flex items-center text-gray-300">
                                        <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    );
};

export default Skills;
