import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Twitter, Github } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-dark relative">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Let's Build the <span className="text-primary">Future</span>
                    </h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                        Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <motion.a
                        href="mailto:adityajannawar249@gmail.com"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/50 transition-all mb-8"
                    >
                        <Mail size={20} />
                        Say Hello
                    </motion.a>

                    <div className="text-gray-400 mb-12">
                        <p className="mb-2">adityajannawar249@gmail.com</p>
                        <p>+91 7507535011 • Pune, Maharashtra</p>
                    </div>

                    <div className="flex justify-center gap-8">
                        {[
                            { icon: Github, href: "#" },
                            { icon: Linkedin, href: "#" },
                            { icon: Twitter, href: "#" },
                        ].map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.href}
                                whileHover={{ y: -5, color: "#0ea5e9" }}
                                className="text-gray-400 transition-colors"
                            >
                                <social.icon size={32} />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>

            <footer className="mt-20 py-8 border-t border-white/10 text-center text-gray-500 text-sm">
                <p>© {new Date().getFullYear()} Aditya Jannawar. All rights reserved.</p>
            </footer>
        </section>
    );
};

export default Contact;
