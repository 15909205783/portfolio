import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="联系" className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-8">联系方式</h2>
        <p className="text-gray-400 mb-8">
          欢迎通过以下方式与我取得联系
        </p>
        <div className="flex justify-center gap-6">
          <a
            href="mailto:hello@example.com"
            className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark transition-colors text-white font-medium"
          >
            Email
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-white/20 hover:bg-white/10 transition-colors text-white font-medium"
          >
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
