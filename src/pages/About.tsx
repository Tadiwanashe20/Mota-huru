import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Award, Users, Shield, Star } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="mb-16 animate-fade-in text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">
              About <span className="text-gradient">Elite Motors</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              For over 20 years, Elite Motors has been the premier destination for luxury and performance vehicles. 
              We're committed to providing an exceptional car buying experience with integrity, transparency, and passion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="glass-effect rounded-2xl p-8 text-center animate-slide-up hover-lift">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-primary to-primary-glow mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">20+ Years</h3>
              <p className="text-muted-foreground">Industry Experience</p>
            </div>

            <div className="glass-effect rounded-2xl p-8 text-center animate-slide-up hover-lift" style={{ animationDelay: "0.1s" }}>
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-primary to-primary-glow mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">15,000+</h3>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>

            <div className="glass-effect rounded-2xl p-8 text-center animate-slide-up hover-lift" style={{ animationDelay: "0.2s" }}>
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-primary to-primary-glow mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">4.9/5</h3>
              <p className="text-muted-foreground">Customer Rating</p>
            </div>

            <div className="glass-effect rounded-2xl p-8 text-center animate-slide-up hover-lift" style={{ animationDelay: "0.3s" }}>
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-primary to-primary-glow mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">100%</h3>
              <p className="text-muted-foreground">Quality Guarantee</p>
            </div>
          </div>

          <div className="glass-effect rounded-2xl p-12 mb-16 animate-fade-in">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 2003, Elite Motors began with a simple vision: to create the most trustworthy and customer-focused 
                luxury car dealership in the region. What started as a small showroom has grown into one of the most respected 
                names in premium automotive retail.
              </p>
              <p>
                Our team of passionate automotive experts carefully curates every vehicle in our inventory, ensuring that each 
                one meets our exacting standards for quality, performance, and value. We believe that buying a car should be 
                an exciting and rewarding experience, not a stressful one.
              </p>
              <p>
                Today, Elite Motors serves customers from across the country, offering an unmatched selection of luxury and 
                performance vehicles, along with comprehensive financing options and exceptional after-sales service.
              </p>
            </div>
          </div>

          <div className="glass-effect rounded-2xl p-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-gradient">Integrity</h3>
                <p className="text-muted-foreground">
                  We conduct business with honesty and transparency, building lasting relationships based on trust.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-gradient">Excellence</h3>
                <p className="text-muted-foreground">
                  We strive for perfection in every aspect of our service, from vehicle quality to customer care.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-3 text-gradient">Passion</h3>
                <p className="text-muted-foreground">
                  Our love for automobiles drives us to provide the best selection and expertise in the industry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
