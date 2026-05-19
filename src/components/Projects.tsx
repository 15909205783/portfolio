import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects, type Project } from '../data/projects';

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      viewport={{ once: true, margin: '-50px' }}
      className="group bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/5"
    >
      {/* 项目截图 */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-accent/10 to-pink-500/10">
        {!imgError ? (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl opacity-30">📁</span>
          </div>
        )}
        {/* 查看遮罩 */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
          <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium px-4 py-2 rounded-full border border-white/30 backdrop-blur-sm">
            查看项目 →
          </span>
        </div>
      </div>

      {/* 卡片内容 */}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-accent-light transition-colors">
          {project.name}
        </h3>
        <p className="text-sm text-gray-400 mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-gray-300 group-hover:bg-accent/15 group-hover:text-accent-light transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
};

const Projects = () => {
  return (
    <section id="项目" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">项目展示</h2>
          <p className="text-gray-400 max-w-md mx-auto">
            一些我参与开发的项目
          </p>
        </motion.div>

        {/* 项目网格 */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
