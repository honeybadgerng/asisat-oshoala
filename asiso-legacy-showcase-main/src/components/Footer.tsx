import { Instagram, Twitter, Globe, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Signature */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-gradient-gold">Asisat</span> Oshoala
            </h3>
            <p className="text-white/80 mb-4 max-w-md">
              Six-time African Women's Footballer of the Year, Champions League winner, 
              and advocate for women's football across Africa.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/20 transition-smooth cursor-pointer">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/20 transition-smooth cursor-pointer">
                <Twitter className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/20 transition-smooth cursor-pointer">
                <Globe className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/20 transition-smooth cursor-pointer">
                <Mail className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/80">
              <li><a href="#about" className="hover:text-gold transition-smooth">About</a></li>
              <li><a href="#timeline" className="hover:text-gold transition-smooth">Career</a></li>
              <li><a href="#awards" className="hover:text-gold transition-smooth">Awards</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-smooth">Gallery</a></li>
              <li><a href="#contact" className="hover:text-gold transition-smooth">Contact</a></li>
            </ul>
          </div>

          {/* Achievements */}
          <div>
            <h4 className="font-semibold mb-4">Key Achievements</h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>6× African Player of the Year</li>
              <li>3× UEFA Champions League Winner</li>
              <li>117 Goals for FC Barcelona</li>
              <li>First African UWCL Winner</li>
              <li>Ballon d'Or Nominee</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm">
            © 2024 Asisat Lamina Oshoala. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/60 text-sm mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-smooth">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-smooth">Foundation</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;