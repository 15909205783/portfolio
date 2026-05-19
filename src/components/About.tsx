import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const About = () => {
  return (
    <section id="关于" className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-8 text-center">关于我</h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          拥有多年 Web 开发经验，热爱探索新技术，善于将复杂问题简单化。
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 rounded-lg p-4 text-center hover:bg-white/10 transition-colors"
            >
              <div className="text-2xl mb-1">{skill.icon}</div>
              <div className="text-sm text-gray-300">{skill.name}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
