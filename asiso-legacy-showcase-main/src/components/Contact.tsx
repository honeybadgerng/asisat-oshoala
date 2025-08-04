import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Instagram, Twitter, Mail, Globe } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Get In <span className="text-gradient-gold">Touch</span>
          </h2>
          <div className="w-20 h-1 accent-gradient rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect for speaking engagements, partnerships, or foundation collaborations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 shadow-elegant">
            <h3 className="text-2xl font-bold text-primary mb-6">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    First Name
                  </label>
                  <Input placeholder="Enter your first name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Last Name
                  </label>
                  <Input placeholder="Enter your last name" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Email Address
                </label>
                <Input type="email" placeholder="Enter your email" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Subject
                </label>
                <Input placeholder="What is this regarding?" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Message
                </label>
                <Textarea 
                  placeholder="Tell us about your inquiry..."
                  className="min-h-[120px]"
                />
              </div>
              
              <Button 
                type="submit"
                size="lg"
                className="w-full bg-gold text-black hover:bg-gold/90 font-semibold transition-bounce"
              >
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Professional Representation */}
            <Card className="p-8 shadow-elegant">
              <h3 className="text-2xl font-bold text-primary mb-6">Professional Representation</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-primary mb-2">Speaking Engagements</h4>
                  <p className="text-muted-foreground">Available for corporate events, sports conferences, and youth programs</p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Brand Partnerships</h4>
                  <p className="text-muted-foreground">Collaboration opportunities with global brands and organizations</p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Foundation Work</h4>
                  <p className="text-muted-foreground">Partnership opportunities with the Asisat Oshoala Foundation</p>
                </div>
              </div>
            </Card>

            {/* Social Media */}
            <Card className="p-8 shadow-elegant">
              <h3 className="text-2xl font-bold text-primary mb-6">Follow the Journey</h3>
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-3 hover:bg-pink-50 hover:border-pink-200 transition-smooth"
                >
                  <Instagram className="w-5 h-5 text-pink-600" />
                  Instagram
                </Button>
                <Button 
                  variant="outline"
                  className="flex items-center gap-3 hover:bg-blue-50 hover:border-blue-200 transition-smooth"
                >
                  <Twitter className="w-5 h-5 text-blue-600" />
                  Twitter
                </Button>
                <Button 
                  variant="outline"
                  className="flex items-center gap-3 hover:bg-gold/10 hover:border-gold/20 transition-smooth"
                >
                  <Globe className="w-5 h-5 text-gold" />
                  Foundation
                </Button>
                <Button 
                  variant="outline"
                  className="flex items-center gap-3 hover:bg-gray-50 hover:border-gray-200 transition-smooth"
                >
                  <Mail className="w-5 h-5 text-gray-600" />
                  Email
                </Button>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-8 bg-gradient-to-r from-gold/5 to-teal/5 border-gold/20">
              <h3 className="text-2xl font-bold text-primary mb-6">By the Numbers</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient-gold">2M+</div>
                  <div className="text-sm text-muted-foreground">Social Media Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient-gold">50+</div>
                  <div className="text-sm text-muted-foreground">Speaking Events</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient-gold">15+</div>
                  <div className="text-sm text-muted-foreground">Brand Partnerships</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient-gold">1000+</div>
                  <div className="text-sm text-muted-foreground">Young Athletes Inspired</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;