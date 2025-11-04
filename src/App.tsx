import React, { useState, useEffect, useRef } from 'react';
import { Award, Briefcase, Code, Mail, Linkedin, ChevronDown, Trophy, BookOpen, Wrench, Zap, MapPin, Rocket, Star, Activity } from 'lucide-react';
import * as THREE from 'three';

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true,
      antialias: true 
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    camera.position.z = 5;

    // Create railway track-inspired geometry
    const particles = new THREE.BufferGeometry();
    const particleCount = 3000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 50;
      positions[i + 1] = (Math.random() - 0.5) * 50;
      positions[i + 2] = (Math.random() - 0.5) * 50;

      const color = new THREE.Color();
      color.setHSL(0.5 + Math.random() * 0.3, 0.7, 0.6);
      colors[i] = color.r;
      colors[i + 1] = color.g;
      colors[i + 2] = color.b;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);

    // Add glowing rings
    const rings = [];
    for (let i = 0; i < 3; i++) {
      const ringGeometry = new THREE.TorusGeometry(2 + i, 0.02, 16, 100);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0x00ffff : i === 1 ? 0x0088ff : 0xff00ff,
        transparent: true,
        opacity: 0.6
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2 + i * 0.2;
      ring.position.z = -5;
      rings.push(ring);
      scene.add(ring);
    }

    // Add geometric shapes
    const shapes = [];
    const geometries = [
      new THREE.OctahedronGeometry(0.3),
      new THREE.IcosahedronGeometry(0.3),
      new THREE.TetrahedronGeometry(0.3)
    ];

    for (let i = 0; i < 15; i++) {
      const geometry = geometries[Math.floor(Math.random() * geometries.length)];
      const material = new THREE.MeshBasicMaterial({
        color: Math.random() * 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.3
      });
      const shape = new THREE.Mesh(geometry, material);
      shape.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      );
      shapes.push(shape);
      scene.add(shape);
    }

    sceneRef.current = { scene, camera, renderer, particleSystem, rings, shapes };

    const animate = () => {
      requestAnimationFrame(animate);

      particleSystem.rotation.y += 0.001;
      particleSystem.rotation.x += 0.0005;

      rings.forEach((ring, i) => {
        ring.rotation.z += 0.002 * (i + 1);
      });

      shapes.forEach((shape, i) => {
        shape.rotation.x += 0.01;
        shape.rotation.y += 0.01;
        shape.position.y += Math.sin(Date.now() * 0.001 + i) * 0.002;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (sceneRef.current) {
      const { camera } = sceneRef.current;
      camera.position.x = mousePos.x * 0.5;
      camera.position.y = mousePos.y * 0.5;
      camera.lookAt(0, 0, 0);
    }
  }, [mousePos]);

  const achievements = [
    { 
      title: "Champion",
      event: "Singapore RailTech Grand Challenge 2024",
      icon: Trophy,
      gradient: "from-yellow-400 via-orange-500 to-red-500"
    },
    { 
      title: "Best Presenter",
      event: "IEEE SOLI 2025 Conference",
      icon: Award,
      gradient: "from-blue-400 via-purple-500 to-pink-500"
    },
    { 
      title: "Published Researcher",
      event: "3 Conference Papers",
      icon: BookOpen,
      gradient: "from-green-400 via-teal-500 to-cyan-500"
    }
  ];

  const projects = [
    {
      title: "LoRa Safety Tracker",
      description: "Championship-winning LoRaWAN real-time tracking and emergency alert system revolutionizing railway maintenance personnel safety in underground tunnels.",
      tech: ["LoRaWAN", "IoT", "Real-Time", "Emergency Systems"],
      impact: "🏆 1st Place - SGRTGC 2024",
      gradient: "from-yellow-400 to-orange-600"
    },
    {
      title: "Railway PA System Design",
      description: "End-to-end PA system design for multiple MRT stations with comprehensive SLD and cable routing architecture.",
      tech: ["AutoCAD", "System Architecture", "Project Management"],
      impact: "Multi-Station Deployment",
      gradient: "from-blue-400 to-purple-600"
    },
    {
      title: "AI Safety Monitor",
      description: "Computer vision system for PPE detection, personnel counting, and facial recognition for railway operations.",
      tech: ["Computer Vision", "AI/ML", "Safety Tech"],
      impact: "Published IEEE Paper",
      gradient: "from-green-400 to-teal-600"
    }
  ];

  const experience = [
    {
      company: "Siemens AG",
      role: "Project Management Intern",
      period: "May 2024 - Dec 2024",
      color: "cyan",
      highlights: [
        "Managed rail communications systems renewal and refurbishment",
        "Designed PA systems for multiple MRT stations",
        "Led installation and commissioning supervision"
      ]
    },
    {
      company: "SAF Ammunition Command",
      role: "Ammunition Reliability SO",
      period: "Oct 2020 - Aug 2022",
      color: "purple",
      highlights: [
        "Centralized ammunition surveillance data systems",
        "Root cause analysis on incident reports",
        "Directed SAFAC Firepower TV content production"
      ]
    },
    {
      company: "ST Engineering Electronics",
      role: "Installation Engineer",
      period: "Sep 2019 - Feb 2020",
      color: "blue",
      highlights: [
        "Supervised PSD system installations",
        "Quality inspections and validation",
        "Technical troubleshooting and resolution"
      ]
    }
  ];

  return (
    <div className="relative bg-black text-white min-h-screen overflow-hidden">
      <canvas 
        ref={canvasRef} 
        className="fixed top-0 left-0 w-full h-full -z-10"
        style={{ opacity: 0.3 }}
      />

      {/* Gradient Overlays */}
      <div className="fixed inset-0 -z-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-blue-900/20 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-radial from-purple-900/20 via-transparent to-transparent"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-purple-500/10"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        ></div>

        <div className="relative z-10 text-center max-w-6xl">
          <div className="mb-8 animate-float">
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-500/30 via-orange-500/30 to-red-500/30 rounded-full border-2 border-yellow-500/50 backdrop-blur-xl shadow-2xl shadow-yellow-500/20">
              <Trophy className="text-yellow-300" size={24} />
              <span className="text-yellow-100 font-bold text-lg">Champion - Singapore RailTech Grand Challenge 2024</span>
              <Star className="text-yellow-300 animate-spin-slow" size={20} />
            </div>
          </div>
          
          <h1 className="text-8xl md:text-9xl font-black mb-6 tracking-tighter">
            <span className="inline-block animate-gradient-x bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent bg-[length:200%_auto]">
              SEAN GOH
            </span>
          </h1>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <Activity className="text-cyan-400 animate-pulse" size={32} />
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Railway Systems Engineer
            </p>
            <Zap className="text-purple-400 animate-pulse" size={32} />
          </div>
          
          <p className="text-xl text-gray-300 mb-4 max-w-4xl mx-auto leading-relaxed">
            Pioneering IoT Innovation in Railway Safety • Award-Winning Researcher • 
            IEEE Published Author • Transforming Infrastructure Through Technology
          </p>

          <div className="flex gap-4 justify-center flex-wrap mb-12 mt-12">
            <a href="#contact" className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-xl font-bold text-lg overflow-hidden transition-all transform hover:scale-110 shadow-2xl shadow-blue-500/50 hover:shadow-cyan-500/70">
              <span className="relative z-10 flex items-center gap-2">
                <Rocket size={20} />
                Let's Connect
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
            <a href="#projects" className="px-10 py-5 bg-white/10 backdrop-blur-xl rounded-xl font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30 hover:border-cyan-400 transform hover:scale-110 shadow-2xl">
              View Projects
            </a>
          </div>

          <div className="flex gap-8 justify-center">
            <a href="mailto:Goh.sean.sgyh@gmail.com" className="group p-4 bg-white/5 backdrop-blur-xl rounded-full hover:bg-cyan-500/20 transition-all border border-white/20 hover:border-cyan-400 transform hover:scale-125 hover:rotate-12">
              <Mail size={28} className="text-gray-300 group-hover:text-cyan-400 transition-colors" />
            </a>
            <a href="https://www.linkedin.com/in/sean-ogta-goh" target="_blank" rel="noopener noreferrer" className="group p-4 bg-white/5 backdrop-blur-xl rounded-full hover:bg-blue-500/20 transition-all border border-white/20 hover:border-blue-400 transform hover:scale-125 hover:-rotate-12">
              <Linkedin size={28} className="text-gray-300 group-hover:text-blue-400 transition-colors" />
            </a>
          </div>

          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
            <ChevronDown size={48} className="text-cyan-400 opacity-70" strokeWidth={3} />
          </div>
        </div>
      </section>

      {/* Floating Stats Bar */}
      <div className="sticky top-4 z-50 px-4 mb-8">
        <div className="max-w-5xl mx-auto bg-black/40 backdrop-blur-2xl rounded-2xl border border-white/20 p-4 shadow-2xl">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="group hover:scale-110 transition-transform">
              <div className="text-3xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">🏆 1st</div>
              <div className="text-xs text-gray-400 font-semibold">SGRTGC 2024</div>
            </div>
            <div className="group hover:scale-110 transition-transform">
              <div className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">3+</div>
              <div className="text-xs text-gray-400 font-semibold">Publications</div>
            </div>
            <div className="group hover:scale-110 transition-transform">
              <div className="text-3xl font-black bg-gradient-to-r from-green-400 to-teal-500 bg-clip-text text-transparent">Honours</div>
              <div className="text-xs text-gray-400 font-semibold">With Merit</div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <section className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black text-center mb-20">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              ACHIEVEMENTS
            </span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="group relative transform hover:scale-105 transition-all duration-500">
                <div className={`absolute -inset-1 bg-gradient-to-r ${achievement.gradient} rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity animate-pulse-slow`}></div>
                <div className="relative bg-black/80 backdrop-blur-2xl p-10 rounded-3xl border-2 border-white/20 hover:border-white/40 transition-all h-full">
                  <div className={`w-20 h-20 bg-gradient-to-br ${achievement.gradient} rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-12 group-hover:scale-110 transition-all shadow-2xl`}>
                    <achievement.icon size={40} className="text-white" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-3xl font-black mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">{achievement.title}</h3>
                  <p className="text-gray-400 text-lg">{achievement.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/30 to-purple-950/30"></div>
        <div className="max-w-7xl mx-auto relative">
          <h2 className="text-6xl md:text-7xl font-black text-center mb-20">
            FEATURED <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">PROJECTS</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative transform hover:scale-105 transition-all duration-500 hover:-translate-y-4">
                <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative bg-black/90 backdrop-blur-2xl rounded-3xl p-8 border-2 border-white/20 group-hover:border-white/40 transition-all h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-4 bg-gradient-to-br ${project.gradient} rounded-2xl shadow-xl`}>
                      <Zap className="text-white" size={32} strokeWidth={2.5} />
                    </div>
                    {project.impact && (
                      <span className="text-xs px-4 py-2 bg-yellow-500/30 text-yellow-200 rounded-full border-2 border-yellow-500/50 font-bold backdrop-blur-xl">
                        {project.impact}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-2xl font-black mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">{project.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs px-4 py-2 bg-blue-500/20 text-blue-200 rounded-full border border-blue-500/40 font-semibold backdrop-blur-xl hover:bg-blue-500/30 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-32 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black text-center mb-20">
            PROFESSIONAL <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">JOURNEY</span>
          </h2>
          
          <div className="space-y-12">
            {experience.map((exp, idx) => (
              <div key={idx} className="group relative pl-12 border-l-4 border-white/20 hover:border-cyan-400 transition-all">
                <div className={`absolute -left-3 top-0 w-6 h-6 bg-${exp.color}-500 rounded-full shadow-2xl shadow-${exp.color}-500/50 group-hover:scale-150 transition-transform`}></div>
                <div className="relative bg-black/60 backdrop-blur-2xl rounded-2xl p-8 border-2 border-white/20 group-hover:border-white/40 transition-all transform group-hover:-translate-x-4 group-hover:shadow-2xl">
                  <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
                    <div>
                      <h3 className={`text-3xl font-black text-${exp.color}-400 mb-2`}>{exp.company}</h3>
                      <p className="text-2xl text-white font-bold">{exp.role}</p>
                    </div>
                    <span className="text-gray-400 font-mono text-lg px-4 py-2 bg-white/5 rounded-lg">{exp.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="text-gray-300 flex items-start text-lg">
                        <span className={`text-${exp.color}-400 mr-3 text-2xl`}>▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="py-32 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-950/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative">
          <h2 className="text-6xl md:text-7xl font-black text-center mb-20">
            TECHNICAL <span className="bg-gradient-to-r from-green-400 via-teal-500 to-cyan-500 bg-clip-text text-transparent">ARSENAL</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Programming", icon: Code, skills: ["C", "Python", "IoT", "Arduino", "PLC", "VBA", "AWS", "Power BI", "MATLAB", "LabVIEW"], color: "green" },
              { title: "Domain Expertise", icon: Briefcase, skills: ["Railway Systems", "Project Management", "Lean Six Sigma", "System Design", "Risk Management", "Safety Engineering"], color: "purple" },
              { title: "Tools & Platforms", icon: Wrench, skills: ["SAP ERP", "Salesforce", "ReliaSoft", "Creo", "AutoCAD", "Cisco IOS", "Linux"], color: "blue" }
            ].map((category, idx) => (
              <div key={idx} className="group transform hover:scale-105 transition-all">
                <div className={`absolute -inset-1 bg-gradient-to-r from-${category.color}-400 to-${category.color}-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative bg-black/80 backdrop-blur-2xl rounded-3xl p-8 border-2 border-white/20 group-hover:border-white/40 transition-all h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-4 bg-gradient-to-br from-${category.color}-400 to-${category.color}-600 rounded-2xl shadow-xl`}>
                      <category.icon size={32} className="text-white" strokeWidth={2.5} />
                    </div>
                    <h3 className={`text-2xl font-black text-${category.color}-400`}>{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span key={i} className={`px-4 py-2 bg-${category.color}-500/20 text-${category.color}-200 rounded-xl text-sm font-semibold border border-${category.color}-500/40 hover:bg-${category.color}-500/30 transition-colors backdrop-blur-xl`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-6xl md:text-7xl font-black mb-12">
            LET'S <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">CONNECT</span>
          </h2>
          
          <p className="text-2xl text-gray-300 mb-16 leading-relaxed">
            Available immediately for groundbreaking opportunities in railway systems, 
            IoT innovation, and sustainable infrastructure engineering.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-16">
            <a href="mailto:Goh.sean.sgyh@gmail.com" className="group relative overflow-hidden">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-black/80 backdrop-blur-2xl rounded-3xl p-8 border-2 border-white/20 group-hover:border-cyan-400 transition-all transform group-hover:scale-105">
                <Mail size={48} className="text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform" strokeWidth={2} />
                <p className="text-white font-semibold text-lg">Goh.sean.sgyh@gmail.com</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/sean-ogta-goh" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-purple-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-black/80 backdrop-blur-2xl rounded-3xl p-8 border-2 border-white/20 group-hover:border-blue-400 transition-all transform group-hover:scale-105">
                <Linkedin size={48} className="text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" strokeWidth={2} />
                <p className="text-white font-semibold text-lg">linkedin.com/in/sean-ogta-goh</p>
              </div>
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 text-gray-400 text-lg">
            <MapPin size={24} className="text-cyan-400" />
            <span className="font-semibold">Singapore • +65 8323 9587</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t-2 border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-300 font-bold text-lg mb-2">© 2025 Sean Goh Yu Haw • Railway Systems Engineer & Innovator</p>
          <p className="text-gray-500">Bachelor of Engineering (Honours with Merit) • Sustainable Infrastructure Engineering</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 10px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
}