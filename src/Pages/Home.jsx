import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const Portfolio = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [isLoading, setIsLoading] = useState(true);
  
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    setTimeout(() => setIsLoading(false), 2000);
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const cursorVariants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
      backgroundColor: 'rgba(99, 102, 241, 0.5)',
    },
    hover: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      scale: 2,
      backgroundColor: 'rgba(99, 102, 241, 0.2)',
      border: '2px solid rgb(99, 102, 241)',
    }
  };

  const projects = [
    {
      title: 'Neural AI Platform',
      category: 'Machine Learning',
      description: 'Next-generation AI platform with real-time processing and advanced neural networks',
      image: 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500',
      stats: { users: '50K+', accuracy: '99.8%', speed: '0.3ms' }
    },
    {
      title: 'Quantum Dashboard',
      category: 'Data Visualization',
      description: 'Revolutionary analytics dashboard with quantum computing integration',
      image: 'bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500',
      stats: { data: '10PB+', charts: '500+', speed: 'Real-time' }
    },
    {
      title: 'Blockchain Exchange',
      category: 'FinTech',
      description: 'Secure cryptocurrency exchange with advanced trading algorithms',
      image: 'bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500',
      stats: { volume: '$2B+', transactions: '1M+', uptime: '99.99%' }
    },
    {
      title: 'Metaverse Studio',
      category: 'Virtual Reality',
      description: 'Immersive 3D content creation platform for the metaverse',
      image: 'bg-gradient-to-br from-orange-500 via-red-500 to-pink-500',
      stats: { worlds: '10K+', users: '2M+', assets: '500K+' }
    }
  ];

  const skills = [
    { name: 'React & Next.js', level: 95, icon: '⚛️' },
    { name: 'TypeScript', level: 92, icon: '📘' },
    { name: 'Node.js & APIs', level: 90, icon: '🚀' },
    { name: 'UI/UX Design', level: 88, icon: '🎨' },
    { name: 'Three.js & WebGL', level: 85, icon: '🎮' },
    { name: 'Cloud Architecture', level: 87, icon: '☁️' }
  ];

  const FloatingElement = ({ children, delay = 0 }) => (
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut'
      }}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="w-20 h-20 border-4 border-indigo-500 border-t-transparent rounded-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Cursor */}
      <motion.div
        variants={cursorVariants}
        animate={cursorVariant}
        className="fixed w-8 h-8 rounded-full pointer-events-none z-50 mix-blend-difference hidden lg:block"
        style={{
          backgroundColor: 'rgba(99, 102, 241, 0.5)',
        }}
      />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left z-50"
        style={{ scaleX: smoothProgress }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-40 backdrop-blur-xl bg-black/30 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold"
            >
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                PORTFOLIO
              </span>
            </motion.div>
            
            <div className="hidden md:flex items-center gap-12">
              {['Work', 'About', 'Skills', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.1 }}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="text-sm tracking-wider hover:text-indigo-400 transition-colors"
                >
                  {item.toUpperCase()}
                </motion.a>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
              className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-sm font-semibold"
            >
              LETS TALK
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'linear'
            }}
            className="w-full h-full"
            style={{
              backgroundImage: 'linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)',
              backgroundSize: '100px 100px',
            }}
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <FloatingElement delay={0}>
            <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
          </FloatingElement>
          <FloatingElement delay={2}>
            <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
          </FloatingElement>
          <FloatingElement delay={4}>
            <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
          </FloatingElement>
        </div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.p
              className="text-indigo-400 text-sm tracking-widest mb-6 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              CREATIVE DEVELOPER & DESIGNER
            </motion.p>
            
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.span
                className="inline-block"
                whileHover={{ scale: 1.05, rotate: -2 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                Crafting
              </motion.span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Digital
              </span>
              <br />
              <motion.span
                className="inline-block"
                whileHover={{ scale: 1.05, rotate: 2 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                Experiences
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Pushing the boundaries of web development with cutting-edge technology and innovative design solutions
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99, 102, 241, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
                className="px-10 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full font-semibold text-lg"
              >
                View Projects
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
                className="px-10 py-4 border-2 border-indigo-500 rounded-full font-semibold text-lg hover:bg-indigo-500/10 transition-colors"
              >
                Get in Touch
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-indigo-500 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-2 bg-indigo-500 rounded-full"
            />
          </div>
              </motion.div>
            </section>
      
            {/* Projects Section */}
            <section id="work" className="py-32 px-6 lg:px-12 relative">
              <div className="max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8 }}
                  className="mb-20"
                >
                  <p className="text-indigo-400 text-sm tracking-widest mb-4 font-semibold">FEATURED WORK</p>
                  <h2 className="text-5xl md:text-7xl font-bold">
                    Selected <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
                  </h2>
                </motion.div>
      
                <div className="space-y-32">
                  {projects.map((project, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="group"
                    >
                      <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          onMouseEnter={() => setCursorVariant('hover')}
                          onMouseLeave={() => setCursorVariant('default')}
                          className="relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer"
                        >
                          <div className={`absolute inset-0 ${project.image} opacity-80 group-hover:opacity-100 transition-opacity duration-500`} />
                          <motion.div
                            className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"
                            whileHover={{ scale: 1.05 }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.5 }}
                              className="text-8xl font-bold opacity-10 group-hover:opacity-20 transition-opacity"
                            >
                              {String(index + 1).padStart(2, '0')}
                            </motion.div>
                          </div>
                        </motion.div>
      
                        <div className={index % 2 === 1 ? 'lg:order-first' : ''}>
                          <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-indigo-400 text-sm tracking-widest mb-4 font-semibold"
                          >
                            {project.category.toUpperCase()}
                          </motion.p>
                          
                          <motion.h3
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold mb-6 group-hover:text-indigo-400 transition-colors"
                          >
                            {project.title}
                          </motion.h3>
                          
                          <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-400 text-lg mb-8 leading-relaxed"
                          >
                            {project.description}
                          </motion.p>
      
                          <div className="grid grid-cols-3 gap-6 mb-8">
                            {Object.entries(project.stats).map(([key, value], i) => (
                              <motion.div
                                key={key}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                              >
                                <p className="text-2xl font-bold text-indigo-400 mb-1">{value}</p>
                                <p className="text-xs text-gray-500 uppercase tracking-wider">{key}</p>
                              </motion.div>
                            ))}
                          </div>
      
                          <motion.button
                            whileHover={{ x: 10 }}
                            onMouseEnter={() => setCursorVariant('hover')}
                            onMouseLeave={() => setCursorVariant('default')}
                            className="flex items-center gap-3 text-indigo-400 font-semibold group-hover:gap-5 transition-all"
                          >
                            <span>Explore Project</span>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
      
            {/* Skills Section */}
            <section id="skills" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-black via-indigo-950/10 to-black">
              <div className="max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-20"
                >
                  <p className="text-indigo-400 text-sm tracking-widest mb-4 font-semibold">EXPERTISE</p>
                  <h2 className="text-5xl md:text-7xl font-bold mb-6">
                    Technical <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Arsenal</span>
                  </h2>
                  <p className="text-gray-400 text-xl max-w-3xl mx-auto">
                    Mastering modern technologies to build exceptional digital products
                  </p>
                </motion.div>
      
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -10 }}
                      onMouseEnter={() => setCursorVariant('hover')}
                      onMouseLeave={() => setCursorVariant('default')}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                      <div className="relative bg-black/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-indigo-500/50 transition-all">
                        <div className="text-5xl mb-4">{skill.icon}</div>
                        <h3 className="text-xl font-bold mb-4">{skill.name}</h3>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-400">Proficiency</span>
                          <span className="text-indigo-400 font-semibold">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
      
            {/* About Section */}
            <section id="about" className="py-32 px-6 lg:px-12">
              <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                  >
                    <p className="text-indigo-400 text-sm tracking-widest mb-4 font-semibold">ABOUT ME</p>
                    <h2 className="text-5xl md:text-6xl font-bold mb-8">
                      Building the <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Future</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                      Im a full-stack developer and designer with a passion for creating immersive digital experiences. With over 7 years of experience, I specialize in building scalable applications that combine stunning design with powerful functionality.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                      My approach focuses on user-centric design, performance optimization, and staying ahead of technological trends. I believe in writing clean, maintainable code that solves real-world problems.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                      When Im not coding, youll find me exploring new frameworks, contributing to open-source projects, or sharing knowledge with the developer community.
                    </p>
                    
                    <div className="flex flex-wrap gap-4">
                      <motion.a
                        href="#"
                        whileHover={{ scale: 1.05 }}
                        onMouseEnter={() => setCursorVariant('hover')}
                        onMouseLeave={() => setCursorVariant('default')}
                        className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full font-semibold"
                      >
                        Download Resume
                      </motion.a>
                      <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        onMouseEnter={() => setCursorVariant('hover')}
                        onMouseLeave={() => setCursorVariant('default')}
                        className="px-8 py-3 border-2 border-indigo-500 rounded-full font-semibold hover:bg-indigo-500/10 transition-colors"
                      >
                        Lets Connect
                      </motion.a>
                    </div>
                  </motion.div>
      
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                  >
                    <div className="relative aspect-square">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl opacity-50 blur-2xl" />
                      <div className="relative h-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl border border-white/10 flex items-center justify-center backdrop-blur-sm">
                        <div className="text-center">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                            className="w-64 h-64 border-4 border-dashed border-indigo-500/30 rounded-full flex items-center justify-center"
                          >
                            <div className="w-48 h-48 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-6xl font-bold">
                              JD
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
      
            {/* Contact Section */}
            <section id="contact" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-black to-indigo-950/20">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8 }}
                >
                  <p className="text-indigo-400 text-sm tracking-widest mb-4 font-semibold">GET IN TOUCH</p>
                  <h2 className="text-5xl md:text-7xl font-bold mb-8">
                    Lets Create <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Together</span>
                  </h2>
                  <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
                    Have a project in mind? Lets discuss how we can bring your vision to life with cutting-edge technology and innovative design.
                  </p>
      
                  <motion.a
                    href="mailto:hello@example.com"
                    whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(99, 102, 241, 0.5)' }}
                    whileTap={{ scale: 0.95 }}
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                    className="inline-block px-12 py-5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full font-bold text-xl mb-16"
                  >
                    hello@example.com
                  </motion.a>
      
                  <div className="flex justify-center gap-8 mb-16">
                    {['GitHub', 'LinkedIn', 'Twitter', 'Dribbble'].map((social) => (
                      <motion.a
                        key={social}
                        href="#"
                        whileHover={{ y: -5 }}
                        onMouseEnter={() => setCursorVariant('hover')}
                        onMouseLeave={() => setCursorVariant('default')}
                        className="text-gray-400 hover:text-indigo-400 transition-colors text-lg"
                      >
                        {social}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>
          </div>
        );
      };
      
      export default Portfolio;

    