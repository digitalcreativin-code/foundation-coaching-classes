import { Badge } from "@/components/ui/badge"
import { 
  GraduationCap, 
  Lightbulb, 
  ClipboardCheck, 
  Heart, 
  BookOpen, 
  Compass, 
  TrendingUp, 
  Star 
} from "lucide-react"

const reasons = [
  {
    icon: GraduationCap,
    title: "Experienced Faculty",
    description: "Learn from qualified and dedicated teachers with years of teaching experience.",
  },
  {
    icon: Lightbulb,
    title: "Concept Clarity",
    description: "Focus on understanding concepts deeply rather than rote memorization.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular Tests",
    description: "Weekly tests and performance evaluation to track your progress.",
  },
  {
    icon: Heart,
    title: "Personal Attention",
    description: "Small batch sizes ensure every student gets individual attention.",
  },
  {
    icon: BookOpen,
    title: "Study Material",
    description: "Comprehensive study material and notes provided for all subjects.",
  },
  {
    icon: Compass,
    title: "Career Guidance",
    description: "Expert guidance for choosing the right career path and opportunities.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Regular progress reports and parent-teacher interactions.",
  },
  {
    icon: Star,
    title: "Bright Future",
    description: "Building strong foundations for better future and success.",
  },
]

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground hover:bg-accent">Our Strengths</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl mb-4 text-balance">
            Why Choose Foundation Coaching Classes?
          </h2>
          <p className="text-primary-foreground/80 leading-relaxed">
            We are committed to providing quality education and helping every student achieve their academic goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div 
              key={reason.title} 
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 hover:bg-primary-foreground/15 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
                <reason.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{reason.title}</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
