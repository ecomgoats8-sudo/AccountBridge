import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Menu,
  X,
  Shield,
  FileText,
  Mail,
  CheckCircle,
  DollarSign,
  Users,
  FileCheck,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Award,
  Zap,
  BarChart3,
  Target,
  Repeat,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sendEmail } from "@/lib/email";

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brandName: "",
    website: "",
    details: "",
  });
  const { toast } = useToast();

  // Video state management
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const emailSent = await sendEmail(formData);

      if (emailSent) {
        toast({
          title: "Inquiry Received!",
          description:
            "We'll contact you within 24 hours to discuss your brand.",
        });
        setFormData({
          name: "",
          email: "",
          brandName: "",
          website: "",
          details: "",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to send inquiry. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full glass-card backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-foreground tracking-tight">
                Supplement
              </span>
              <span className="text-2xl font-bold text-gold tracking-tight">
                Scale
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm font-medium text-muted-foreground hover:text-gold transition-all uppercase tracking-wider hover:scale-110"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm font-medium text-muted-foreground hover:text-gold transition-all uppercase tracking-wider hover:scale-110"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("results")}
                className="text-sm font-medium text-muted-foreground hover:text-gold transition-all uppercase tracking-wider hover:scale-110"
              >
                Results
              </button>
              <button
                onClick={() => scrollToSection("case-study")}
                className="text-sm font-medium text-muted-foreground hover:text-gold transition-all uppercase tracking-wider hover:scale-110"
              >
                Case Study
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-gold text-black hover:bg-gold-light font-bold uppercase tracking-wider shadow-[var(--shadow-gold)] hover:scale-105 transition-all relative overflow-hidden group"
              >
                <span className="relative z-10">Partner With Us</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-muted/20 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-gold" />
              ) : (
                <Menu className="h-6 w-6 text-gold" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 space-y-2 border-t border-border/50">
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left py-3 px-4 text-sm font-medium text-muted-foreground hover:text-gold hover:bg-muted/10 transition-all uppercase rounded-lg"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left py-3 px-4 text-sm font-medium text-muted-foreground hover:text-gold hover:bg-muted/10 transition-all uppercase rounded-lg"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("results")}
                className="block w-full text-left py-3 px-4 text-sm font-medium text-muted-foreground hover:text-gold hover:bg-muted/10 transition-all uppercase rounded-lg"
              >
                Results
              </button>
              <button
                onClick={() => scrollToSection("case-study")}
                className="block w-full text-left py-3 px-4 text-sm font-medium text-muted-foreground hover:text-gold hover:bg-muted/10 transition-all uppercase rounded-lg"
              >
                Case Study
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gold text-black hover:bg-gold-light font-bold uppercase mt-2"
              >
                Partner With Us
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden hero-pattern py-20 lg:py-32 border-b border-gold/10">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 -left-20 w-72 h-72 bg-gold/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-block animate-fade-in">
              <Badge className="bg-gold/10 text-gold border-gold/30 px-6 py-2.5 text-sm font-medium uppercase tracking-widest glow-border">
                <Sparkles className="w-4 h-4 inline mr-2" />
                AI-Powered Social Media Growth
              </Badge>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bebas tracking-tight text-foreground leading-none text-shadow-gold animate-fade-in">
              WE SCALE SUPPLEMENT BRANDS
              <span className="block bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent mt-2">
                THROUGH AI-POWERED SOCIAL MEDIA
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
              Abdallah Nuruddeen & Vivek Katari leverage cutting-edge AI
              technology to build and manage high-performing social accounts
              that drive{" "}
              <span className="text-gold font-bold">real revenue</span> for
              supplement brands.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button
                size="lg"
                className="bg-gold text-black hover:bg-gold-light font-bold text-lg px-12 py-8 uppercase tracking-wider shadow-[var(--shadow-gold)] hover:scale-105 transition-all relative overflow-hidden group"
                onClick={() => scrollToSection("results")}
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Our Portfolio
                  <ArrowRight className="h-5 w-5" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-3 pt-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img
                    key={i}
                    src={`/testimonials/avatar_${i}.png`}
                    alt={`Brand Partner ${i}`}
                    className="w-12 h-12 rounded-full object-cover border-2 border-background shadow-lg"
                  />
                ))}
              </div>
              <div className="text-left">
                <p className="text-sm text-muted-foreground">
                  <span className="text-gold font-bold text-lg">10+</span> Brand
                  Partners
                </p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-gold"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Numbers Section */}
      <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-gold/5"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-gold/10 text-gold border-gold/30 mb-4 uppercase tracking-wider">
              Our Numbers
            </Badge>
            <h2 className="text-5xl sm:text-6xl font-bebas text-foreground tracking-tight">
              THE RESULTS{" "}
              <span className="text-gold text-shadow-gold">SPEAK</span>
            </h2>
          </div>

          {/* Statistics Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <Card className="text-center glass-card glow-border hover:scale-105 transition-all group">
              <CardContent className="p-10 space-y-6">
                <div className="relative">
                  <TrendingUp className="h-20 w-20 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-6xl font-bebas bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  5M+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Total Views Generated
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card glow-border hover:scale-105 transition-all group">
              <CardContent className="p-10 space-y-6">
                <div className="relative">
                  <BarChart3 className="h-20 w-20 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-6xl font-bebas bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  15+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Active Accounts
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card glow-border hover:scale-105 transition-all group">
              <CardContent className="p-10 space-y-6">
                <div className="relative">
                  <Users className="h-20 w-20 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-6xl font-bebas bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  500K+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Combined Followers
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card glow-border hover:scale-105 transition-all group">
              <CardContent className="p-10 space-y-6">
                <div className="relative">
                  <DollarSign className="h-20 w-20 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-6xl font-bebas bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  $250K+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Revenue Generated
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section
        id="services"
        className="py-20 lg:py-32 bg-gradient-to-b from-secondary/20 to-background border-y border-gold/10"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/10 text-gold border-gold/30 mb-4 uppercase tracking-wider">
              What We Do
            </Badge>
            <h2 className="text-5xl sm:text-6xl font-bebas text-foreground tracking-tight mb-6">
              AI-POWERED{" "}
              <span className="text-gold text-shadow-gold">SOCIAL GROWTH</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We manage social media accounts specifically for the supplement
              industry using advanced AI content generation. Our AI-powered
              approach allows us to create high-volume, high-quality content
              that attracts engaged audiences interested in fitness, health, and
              wellness.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "AI Content Creation",
                description:
                  "Use AI to rapidly create and test content across multiple accounts at scale",
              },
              {
                icon: Target,
                title: "Niche Building",
                description:
                  "Build and grow niche accounts in the fitness and wellness space",
              },
              {
                icon: Users,
                title: "Audience Growth",
                description:
                  "Generate content that resonates with health-conscious audiences",
              },
              {
                icon: DollarSign,
                title: "Brand Partnerships",
                description:
                  "Drive measurable sales through data-optimized campaigns",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="text-center glass-card glow-border hover:scale-105 transition-all group"
              >
                <CardContent className="p-8 space-y-6">
                  <div className="relative">
                    <item.icon className="w-16 h-16 text-gold mx-auto" />
                    <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/40 transition-colors mx-auto w-16 h-16"></div>
                  </div>
                  <h3 className="text-2xl font-bebas text-foreground tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Tools Showcase */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <p className="text-lg text-muted-foreground uppercase tracking-widest font-medium">
                Powered By Industry-Leading AI Tools
              </p>
            </div>

            <div className="relative">
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent blur-3xl"></div>

              <div className="relative glass-card glow-border rounded-2xl p-8 lg:p-12">
                <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
                  {[
                    {
                      name: "Nano Banana",
                      logo: "/tools/nano_banana.png",
                      color: "from-yellow-400 to-orange-500",
                    },
                    {
                      name: "Veo 3",
                      logo: "/tools/veo3.png",
                      color: "from-blue-400 to-purple-500",
                    },
                    {
                      name: "Claude",
                      logo: "/tools/claude.png",
                      color: "from-orange-400 to-red-500",
                    },
                    {
                      name: "Higgsfield",
                      logo: "/tools/higgsfield.png",
                      color: "from-green-400 to-teal-500",
                    },
                    {
                      name: "Krea",
                      logo: "/tools/krea.png",
                      color: "from-pink-400 to-purple-500",
                    },
                    {
                      name: "Heydra",
                      logo: "/tools/heydra.png",
                      color: "from-cyan-400 to-blue-500",
                    },
                    {
                      name: "HeyGen",
                      logo: "/tools/heygen.png",
                      color: "from-violet-400 to-purple-600",
                    },
                  ].map((tool, index) => (
                    <div
                      key={index}
                      className="group relative flex flex-col items-center gap-3"
                    >
                      <div className="relative">
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${tool.color} rounded-full blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300 scale-110`}
                        ></div>
                        <div className="relative w-20 h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-2 border-gold/30 group-hover:border-gold transition-all duration-300 group-hover:scale-110 bg-secondary/50">
                          <img
                            src={tool.logo}
                            alt={tool.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <span className="text-sm font-bold text-muted-foreground group-hover:text-gold transition-colors text-center">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <p className="text-muted-foreground text-sm">
                    We leverage{" "}
                    <span className="text-gold font-semibold">
                      7+ cutting-edge AI platforms
                    </span>{" "}
                    to create diverse, high-quality content at scale
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The AI Advantage Section */}
      <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-gold/10 text-gold border-gold/30 mb-4 uppercase tracking-wider">
              Our Edge
            </Badge>
            <h2 className="text-5xl sm:text-6xl font-bebas text-foreground tracking-tight">
              THE AI{" "}
              <span className="text-gold text-shadow-gold">ADVANTAGE</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: TrendingUp,
                title: "Scale Without Compromise",
                description:
                  "AI allows us to manage multiple high-performing accounts simultaneously while maintaining content quality and consistency.",
              },
              {
                icon: BarChart3,
                title: "Data-Driven Content",
                description:
                  "Our AI analyzes what works and continuously optimizes content strategy based on real performance metrics.",
              },
              {
                icon: Repeat,
                title: "Rapid Testing & Iteration",
                description:
                  "We can test dozens of content variations to find what resonates best with each audience segment.",
              },
              {
                icon: DollarSign,
                title: "Cost-Effective Growth",
                description:
                  "AI-powered content creation means better ROI for our brand partners—more reach, less overhead.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-6 p-8 glass-card glow-border rounded-lg hover:scale-105 transition-transform"
              >
                <div className="relative flex-shrink-0">
                  <item.icon className="h-12 w-12 text-gold" />
                  <div className="absolute inset-0 blur-xl bg-gold/20"></div>
                </div>
                <div>
                  <h3 className="text-2xl font-bebas text-foreground tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 lg:py-32 bg-gradient-to-b from-secondary/20 to-background border-y border-gold/10"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <div>
                <Badge className="bg-gold/10 text-gold border-gold/30 mb-4 uppercase tracking-wider">
                  About Us
                </Badge>
                <h2 className="text-5xl sm:text-6xl font-bebas text-foreground tracking-tight leading-tight mb-6">
                  WHO WE ARE &
                  <span className="block text-gold text-shadow-gold">
                    WHY WE DO THIS
                  </span>
                </h2>
              </div>

              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <div className="flex gap-4">
                  <Award className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-foreground font-bold mb-2">
                      Social Media Should Drive Sales, Not Just Likes
                    </p>
                    <p>
                      Abdallah Nuruddeen and Vivek Katari built this business on
                      a simple principle: social media success means real
                      revenue, not vanity metrics.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <TrendingUp className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-foreground font-bold mb-2">
                      Supplement Industry Specialists
                    </p>
                    <p>
                      We specialize exclusively in the supplement industry
                      because we understand the market, the audience, and what
                      converts viewers into customers.
                    </p>
                  </div>
                </div>

                <div className="border-t border-gold/20 pt-6 mt-6 space-y-3">
                  <p className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-gold" />
                    <a
                      href="mailto:ecomgoats8@gmail.com"
                      className="text-gold hover:text-gold-light underline transition-colors font-medium"
                    >
                      ecomgoats8@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <Card className="glass-card glow-border hover:shadow-2xl transition-shadow">
              <CardContent className="p-10 space-y-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-8 h-8 text-gold" />
                  <h3 className="text-3xl font-bebas text-gold tracking-tight">
                    LEADERSHIP TEAM
                  </h3>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3 p-6 rounded-lg bg-secondary/30 border border-gold/10">
                    <div className="mb-4">
                      <img
                        src="/founder1.jpeg"
                        alt="Abdallah Nuruddeen"
                        className="w-32 h-32 rounded-full object-cover border-2 border-gold/30 mx-auto"
                      />
                    </div>
                    <h4 className="text-2xl font-bold text-foreground text-center">
                      Abdallah Nuruddeen
                    </h4>
                    <p className="text-sm text-gold font-bold uppercase tracking-widest text-center">
                      Co-Founder & Chief of Strategy
                    </p>
                    <p className="text-base text-muted-foreground leading-relaxed text-center">
                      Prior Sales Training at JP Morgan
                      <br />
                      $150K+ in e-commerce sales.
                    </p>
                  </div>

                  <div className="space-y-3 p-6 rounded-lg bg-secondary/30 border border-gold/10">
                    <div className="mb-4">
                      <img
                        src="/founder_vk.png"
                        alt="Vivek Katari"
                        className="w-32 h-32 rounded-full object-cover border-2 border-gold/30 mx-auto"
                      />
                    </div>
                    <h4 className="text-2xl font-bold text-foreground text-center">
                      Vivek Katari
                    </h4>
                    <p className="text-sm text-gold font-bold uppercase tracking-widest text-center">
                      Co-Founder & Chief of Marketing
                    </p>
                    <p className="text-base text-muted-foreground leading-relaxed text-center">
                      Former Chief of Marketing at Owner.com, a restaurant
                      company now valued at $1B. $250K+ in e-commerce sales.
                    </p>
                  </div>
                </div>

                <div className="border-t border-gold/30 pt-6 space-y-2"></div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results/Portfolio Section */}
      <section
        id="results"
        className="py-20 lg:py-32 bg-background relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-gold/5"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-gold/10 text-gold border-gold/30 mb-4 uppercase tracking-wider">
              Our Results
            </Badge>
            <h2 className="text-5xl sm:text-6xl font-bebas text-foreground tracking-tight">
              BRANDS WE'VE{" "}
              <span className="text-gold text-shadow-gold">PARTNERED WITH</span>
            </h2>
            <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto">
              We've partnered our managed accounts with leading supplement
              brands, delivering campaigns that generate authentic engagement
              and conversions.
            </p>
          </div>

          {/* Results Metrics */}
          <div className="grid sm:grid-cols-3 gap-8 mb-16">
            <Card className="text-center glass-card glow-border hover:scale-105 transition-all group">
              <CardContent className="p-10 space-y-4">
                <h3 className="text-5xl font-bebas bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  5M+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Views on Branded Content
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card glow-border hover:scale-105 transition-all group">
              <CardContent className="p-10 space-y-4">
                <h3 className="text-5xl font-bebas bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  8.5%
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Average Engagement Rate
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card glow-border hover:scale-105 transition-all group">
              <CardContent className="p-10 space-y-4">
                <h3 className="text-5xl font-bebas bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  $250K+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Tracked Revenue
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Rosabella Case Study Section */}
      <section
        id="case-study"
        className="py-20 lg:py-32 bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20">
            <Badge className="bg-gold/10 text-gold border-gold/30 mb-4 uppercase tracking-wider">
              Featured Case Study
            </Badge>
            <h2 className="text-5xl sm:text-7xl font-bebas text-foreground tracking-tight mb-6">
              ROSABELLA{" "}
              <span className="bg-gradient-to-r from-gold via-gold to-gold bg-clip-text text-transparent">
                SUCCESS STORY
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              How we generated{" "}
              <span className="text-gold font-bold">$100,000+ in sales</span>{" "}
              for Rosabella's electrolyte supplements using AI-powered video
              content
            </p>
          </div>

          {/* Brand Overview Card */}
          <Card className="max-w-6xl mx-auto glass-card mb-16 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-gold/5 opacity-50"></div>
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2">
                {/* Brand Image Side - Flip Card */}
                <div className="relative min-h-[400px] bg-gradient-to-br from-gold/30 via-gold/20 to-transparent flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(234,179,8,0.2),transparent_70%)]"></div>

                  {/* Flip Card Container */}
                  <div className="flip-card w-full h-64 sm:h-80 relative z-10">
                    <div className="flip-card-inner">
                      {/* Front - Brand Logo */}
                      <div className="flip-card-front rounded-xl overflow-hidden shadow-2xl">
                        <img
                          src="/case-studies/rosabella_brand_transparent.png"
                          alt="Rosabella Brand Logo"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Back - Products Showcase */}
                      <div className="flip-card-back rounded-xl overflow-hidden shadow-2xl">
                        <img
                          src="/case-studies/rosabella_products.png"
                          alt="Rosabella Products"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Hover Hint */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gold/70 text-sm font-medium flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Hover to see products
                  </div>
                </div>

                {/* Brand Info Side */}
                <div className="p-10 lg:p-14 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                      R
                    </div>
                    <div>
                      <h3 className="text-3xl font-bebas text-foreground tracking-tight">
                        ROSABELLA
                      </h3>
                      <p className="text-gold font-medium">
                        Premium Electrolyte Supplements
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-secondary/30 border border-gold/20">
                      <p className="text-sm text-gold font-bold uppercase tracking-wider mb-1">
                        Brand Category
                      </p>
                      <p className="text-lg text-foreground">
                        Electrolyte & Hydration Supplements
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/30 border border-gold/20">
                      <p className="text-sm text-gold font-bold uppercase tracking-wider mb-1">
                        Platform
                      </p>
                      <p className="text-lg text-foreground flex items-center gap-2">
                        <span className="w-5 h-5 bg-[#FF9900] rounded flex items-center justify-center text-black text-xs font-bold">
                          A
                        </span>
                        Amazon Marketplace
                      </p>
                    </div>
                    <a
                      href="https://www.amazon.com/stores/Rosabella/page/FAB42A6B-B899-4FC5-A332-A61321B2CEAD"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors font-medium"
                    >
                      View on Amazon
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Metrics */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-6xl mx-auto">
            <Card className="text-center glass-card hover:scale-105 transition-all group border-gold/20 hover:border-gold/40">
              <CardContent className="p-8 space-y-4">
                <div className="relative">
                  <DollarSign className="h-16 w-16 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-5xl font-bebas bg-gradient-to-r from-gold to-gold bg-clip-text text-transparent">
                  $100K+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Revenue Generated
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card hover:scale-105 transition-all group border-gold/20 hover:border-gold/40">
              <CardContent className="p-8 space-y-4">
                <div className="relative">
                  <TrendingUp className="h-16 w-16 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-5xl font-bebas bg-gradient-to-r from-gold to-gold bg-clip-text text-transparent">
                  2M+
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Video Views
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card hover:scale-105 transition-all group border-gold/20 hover:border-gold/40">
              <CardContent className="p-8 space-y-4">
                <div className="relative">
                  <Zap className="h-16 w-16 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-5xl font-bebas bg-gradient-to-r from-gold to-gold bg-clip-text text-transparent">
                  AI
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Powered Content
                </p>
              </CardContent>
            </Card>

            <Card className="text-center glass-card hover:scale-105 transition-all group border-gold/20 hover:border-gold/40">
              <CardContent className="p-8 space-y-4">
                <div className="relative">
                  <Award className="h-16 w-16 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20 group-hover:bg-gold/30 transition-colors"></div>
                </div>
                <h3 className="text-5xl font-bebas bg-gradient-to-r from-gold to-gold bg-clip-text text-transparent">
                  #1
                </h3>
                <p className="text-muted-foreground font-bold uppercase tracking-wider text-sm">
                  Top Performing Partner
                </p>
              </CardContent>
            </Card>
          </div>

          {/* AI Videos Showcase */}
          <div className="max-w-6xl mx-auto mb-16">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bebas text-foreground tracking-tight mb-4">
                OUR <span className="text-gold">AI-GENERATED</span> VIDEOS
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These AI-powered videos drove massive engagement and sales for
                Rosabella's electrolyte products
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Video 1 */}
              <Card className="glass-card overflow-hidden group border-gold/20 hover:border-gold/40 transition-colors">
                <div className="relative aspect-[9/16]">
                  {/* Video Element */}
                  <video
                    ref={video1Ref}
                    className="w-full h-full object-cover"
                    loop
                    muted
                    playsInline
                    controls
                    onPlay={() => {
                      setActiveVideo(1);
                      if (video2Ref.current) video2Ref.current.pause();
                    }}
                    onPause={() => {
                      if (activeVideo === 1) setActiveVideo(null);
                    }}
                    onEnded={() => setActiveVideo(null)}
                  >
                    <source
                      src="/case-studies/videoSample1.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>

                  {/* Play Button Overlay */}
                  {activeVideo !== 1 && (
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity hover:bg-black/40 cursor-pointer"
                      onClick={() => {
                        if (video1Ref.current) video1Ref.current.play();
                      }}
                    >
                      <div className="w-20 h-20 rounded-full bg-gold/90 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
                        <svg
                          className="w-10 h-10 text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* AI Badge */}
                  <div className="absolute top-4 right-4 flex gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full pointer-events-none">
                    <span
                      className={`w-3 h-3 rounded-full ${activeVideo === 1 ? "bg-red-500" : "bg-gold"} animate-pulse`}
                    ></span>
                    <span className="text-xs text-gold font-medium">
                      {activeVideo === 1 ? "Playing" : "AI Generated"}
                    </span>
                  </div>
                </div>
              </Card>

              {/* Video 2 */}
              <Card className="glass-card overflow-hidden group border-gold/20 hover:border-gold/40 transition-colors">
                <div className="relative aspect-[9/16]">
                  {/* Video Element */}
                  <video
                    ref={video2Ref}
                    className="w-full h-full object-cover"
                    loop
                    muted
                    playsInline
                    controls
                    onPlay={() => {
                      setActiveVideo(2);
                      if (video1Ref.current) video1Ref.current.pause();
                    }}
                    onPause={() => {
                      if (activeVideo === 2) setActiveVideo(null);
                    }}
                    onEnded={() => setActiveVideo(null)}
                  >
                    <source
                      src="/case-studies/videoSample2.mp4"
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>

                  {/* Play Button Overlay */}
                  {activeVideo !== 2 && (
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity hover:bg-black/40 cursor-pointer"
                      onClick={() => {
                        if (video2Ref.current) video2Ref.current.play();
                      }}
                    >
                      <div className="w-20 h-20 rounded-full bg-gold/90 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
                        <svg
                          className="w-10 h-10 text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* AI Badge */}
                  <div className="absolute top-4 right-4 flex gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full pointer-events-none">
                    <span
                      className={`w-3 h-3 rounded-full ${activeVideo === 2 ? "bg-red-500" : "bg-gold"} animate-pulse`}
                    ></span>
                    <span className="text-xs text-gold font-medium">
                      {activeVideo === 2 ? "Playing" : "AI Generated"}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Testimonial/Quote */}
          <Card className="max-w-4xl mx-auto glass-card border-gold/20">
            <CardContent className="p-10 lg:p-14">
              <div className="text-center space-y-6">
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-8 h-8 fill-gold"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-2xl lg:text-3xl font-medium text-foreground leading-relaxed italic">
                  "The AI video approach transformed our Amazon presence. We
                  went from struggling to stand out to generating over $100K in
                  sales with content that truly connects with our audience."
                </blockquote>
                <div className="flex items-center justify-center gap-4 pt-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold flex items-center justify-center text-white font-bold text-xl">
                    R
                  </div>
                  <div className="text-left">
                    <p className="text-foreground font-bold text-lg">
                      Rosabella Team
                    </p>
                    <p className="text-gold text-sm font-medium">
                      Amazon Supplement Brand
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-secondary/20 to-background border-y border-gold/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-gold/10 text-gold border-gold/30 mb-4 uppercase tracking-wider">
              Why Us
            </Badge>
            <h2 className="text-5xl sm:text-6xl font-bebas text-foreground tracking-tight">
              WHY SUPPLEMENT BRANDS{" "}
              <span className="text-gold text-shadow-gold">CHOOSE US</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                title: "Niche Expertise",
                description:
                  "We understand the supplement industry and know how to reach buyers, not just scrollers.",
              },
              {
                icon: Users,
                title: "Authentic Audiences",
                description:
                  "Our accounts have real, engaged followers who trust our content and recommendations.",
              },
              {
                icon: BarChart3,
                title: "Proven ROI",
                description:
                  "Every partnership is tracked with clear metrics: views, engagement, clicks, and revenue.",
              },
              {
                icon: Shield,
                title: "Full-Service Management",
                description:
                  "We handle everything from content creation to brand negotiations and campaign reporting.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center space-y-6 p-8 glass-card glow-border rounded-lg hover:scale-105 transition-transform"
              >
                <div className="relative inline-block">
                  <item.icon className="h-20 w-20 text-gold mx-auto" />
                  <div className="absolute inset-0 blur-2xl bg-gold/20"></div>
                </div>
                <h3 className="text-2xl font-bebas text-foreground tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="contact"
        className="py-20 lg:py-32 bg-gradient-to-b from-secondary/20 via-gold/5 to-secondary/20 border-y border-gold/10 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl mx-auto text-center space-y-6 mb-12">
            <Badge className="bg-gold/10 text-gold border-gold/30 uppercase tracking-wider">
              Partner With Us
            </Badge>
            <h2 className="text-5xl sm:text-7xl font-bebas text-foreground tracking-tight leading-tight">
              LET'S SCALE YOUR
              <span className="block text-gold text-shadow-gold">
                SUPPLEMENT BRAND
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              <span className="text-gold font-bold">
                For Supplement Brands:
              </span>{" "}
              Get your products in front of engaged, conversion-ready audiences.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto shadow-2xl glass-card glow-border">
            <CardContent className="p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-bold mb-3 text-foreground uppercase tracking-wider flex items-center gap-2"
                    >
                      Your Name *
                    </label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-secondary/50 border-gold/20 focus:border-gold h-12 text-lg"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold mb-3 text-foreground uppercase tracking-wider"
                    >
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-secondary/50 border-gold/20 focus:border-gold h-12 text-lg"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="brandName"
                      className="block text-sm font-bold mb-3 text-foreground uppercase tracking-wider"
                    >
                      Brand Name
                    </label>
                    <Input
                      id="brandName"
                      type="text"
                      placeholder="Your Supplement Brand"
                      value={formData.brandName}
                      onChange={(e) =>
                        setFormData({ ...formData, brandName: e.target.value })
                      }
                      className="w-full bg-secondary/50 border-gold/20 focus:border-gold h-12 text-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="website"
                      className="block text-sm font-bold mb-3 text-foreground uppercase tracking-wider"
                    >
                      Website
                    </label>
                    <Input
                      id="website"
                      type="text"
                      placeholder="www.yourbrand.com"
                      value={formData.website}
                      onChange={(e) =>
                        setFormData({ ...formData, website: e.target.value })
                      }
                      className="w-full bg-secondary/50 border-gold/20 focus:border-gold h-12 text-lg"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="details"
                    className="block text-sm font-bold mb-3 text-foreground uppercase tracking-wider"
                  >
                    Tell Us About Your Brand
                  </label>
                  <Textarea
                    id="details"
                    rows={5}
                    placeholder="What products do you sell? What are your marketing goals? What social platforms are you interested in?"
                    value={formData.details}
                    onChange={(e) =>
                      setFormData({ ...formData, details: e.target.value })
                    }
                    className="w-full bg-secondary/50 border-gold/20 focus:border-gold text-lg"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-gold text-black hover:bg-gold-light font-bold text-xl py-8 uppercase tracking-wider shadow-[var(--shadow-gold)] hover:scale-105 transition-all relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-black"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Let's Discuss Your Brand
                        <ArrowRight className="h-6 w-6" />
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </Button>

                <p className="text-xs text-muted-foreground text-center pt-2">
                  By submitting, you agree to our{" "}
                  <a href="#" className="text-gold hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-gold hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-foreground py-16 border-t border-gold/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Column 1 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-foreground tracking-tight">
                  Supplement
                </span>
                <span className="text-2xl font-bold text-gold tracking-tight">
                  Scale
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                AI-powered social media management for supplement brands.
                Driving real revenue, not just likes.
              </p>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <h4 className="font-bold text-gold uppercase tracking-widest text-sm">
                Contact
              </h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p className="hover:text-gold transition-colors">
                  ecomgoats8@gmail.com
                </p>
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-4">
              <h4 className="font-bold text-gold uppercase tracking-widest text-sm">
                Legal
              </h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <a href="#" className="block hover:text-gold transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="block hover:text-gold transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="block hover:text-gold transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gold/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Supplement Scale. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
