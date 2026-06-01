import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, Users, Award, BookOpen, GraduationCap } from "lucide-react"

const stats = [
  { icon: Users, value: "5,000+", label: "Students" },
  { icon: Award, value: "95%", label: "Success Rate" },
  { icon: BookOpen, value: "Class 5-12", label: "All Classes" },
]

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <Badge className="mb-6 bg-accent text-accent-foreground hover:bg-accent gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-foreground animate-pulse" />
              Admissions Open for 2026-27
            </Badge>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight text-balance">
              Build a Strong{" "}
              <span className="text-primary">Foundation</span>{" "}
              for Success
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Quality coaching for Classes 5-12, English Speaking, and more. Expert teachers, affordable fees, and FREE doubt classes for all students!
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-lg"
                asChild
              >
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="gap-2 border-primary/30 hover:bg-primary/5">
                <Play className="h-4 w-4" />
                Take a Free Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <stat.icon className="h-4 w-4 text-primary" />
                    <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="relative lg:h-[500px]">
            <div className="relative h-full rounded-2xl bg-card border border-border overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
              
              {/* Featured Image Placeholder with Visual Interest */}
              <div className="h-full flex items-center justify-center p-8">
                <div className="relative w-full max-w-md">
                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
                  
                  {/* Card Stack Visual */}
                  <div className="relative space-y-4">
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm transform -rotate-2">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                          <BookOpen className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Class 5-10 Foundation</p>
                          <p className="text-sm text-muted-foreground">All Subjects Covered</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-card border border-border rounded-xl p-6 shadow-sm transform rotate-1">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                          <GraduationCap className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Class 11-12 Streams</p>
                          <p className="text-sm text-muted-foreground">Science • Commerce • Arts</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-primary text-primary-foreground rounded-xl p-6 shadow-lg transform -rotate-1">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                          <Users className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">FREE Doubt Classes</p>
                          <p className="text-sm text-primary-foreground/80">Open to All Students</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
