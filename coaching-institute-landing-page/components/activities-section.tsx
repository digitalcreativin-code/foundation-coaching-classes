import { Badge } from "@/components/ui/badge"
import { 
  FileCheck, 
  Target, 
  HelpCircle, 
  Compass, 
  Trophy, 
  Sparkles, 
  Users, 
  BarChart3 
} from "lucide-react"

const activities = [
  {
    icon: FileCheck,
    title: "Regular Tests",
    description: "Weekly assessments to evaluate understanding",
  },
  {
    icon: Target,
    title: "Mock Tests",
    description: "Exam-pattern tests for board preparation",
  },
  {
    icon: HelpCircle,
    title: "Doubt Sessions",
    description: "Daily doubt clearing classes for all students",
  },
  {
    icon: Compass,
    title: "Career Guidance",
    description: "Expert counseling for career planning",
  },
  {
    icon: Trophy,
    title: "Competition Prep",
    description: "Olympiad and scholarship exam training",
  },
  {
    icon: Sparkles,
    title: "Personality Development",
    description: "Building confidence and communication skills",
  },
  {
    icon: Users,
    title: "Parent-Teacher Interaction",
    description: "Regular meetings to discuss progress",
  },
  {
    icon: BarChart3,
    title: "Performance Reports",
    description: "Detailed analysis and improvement plans",
  },
]

export function ActivitiesSection() {
  return (
    <section id="activities" className="py-16 lg:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary">What We Offer</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4 text-balance">
            Activities & Facilities
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Beyond regular classes, we provide comprehensive support for holistic student development.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity) => (
            <div 
              key={activity.title} 
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <activity.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{activity.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
