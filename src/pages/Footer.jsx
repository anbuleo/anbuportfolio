import logo from '../assets/logo.png';
import { ArrowUp } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/Icons';

const links = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-background/80 backdrop-blur-xl pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <a href="#hero" className="mb-4 inline-block" aria-label="Back to top">
              <img src={logo} alt="Anbu Liyon" className="h-8 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            </a>
            <p className="text-foreground-muted max-w-sm">
              Full Stack MERN Developer and Team Lead building SaaS and enterprise software. Open to remote, contract and freelance work.
            </p>
            <a href="/Anbuliyon_Full_Stack_Resume.pdf" download className="inline-block mt-4 text-sm font-medium text-primary hover:text-primary-light transition-colors">
              Download resume →
            </a>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4 text-base">Navigate</h3>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="inline-block py-2 text-foreground-muted hover:text-primary transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4 text-base">Connect</h3>
            <div className="flex space-x-3 mb-4">
              <a href="https://github.com/anbuleo" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-foreground-muted hover:bg-primary hover:text-white transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/anbu-liyon-068352284" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-foreground-muted hover:bg-primary hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <a href="mailto:anbuliyon@gmail.com" className="text-foreground-muted hover:text-primary transition-colors text-sm break-words">anbuliyon@gmail.com</a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground-muted">
          <p>© {currentYear} Anbu Liyon · Byte Pairs. All rights reserved.</p>
          <a href="#hero" className="flex items-center gap-2 hover:text-white transition-colors group">
            Back to top <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
