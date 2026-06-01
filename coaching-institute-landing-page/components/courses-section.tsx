import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Calculator, FlaskConical, Globe, Languages, Briefcase, GraduationCap, Gift, Users } from "lucide-react"

const courses = [
  {
    title: "Classes 5, 6, 7, 8, 9, 10",
    subtitle: "All Subjects",
    description: "Complete foundation building for school students with focus on NCERT curriculum and concept clarity.",
    icon: BookOpen,
    badge: "Foundation",
    subjects: ["English", "Maths", "Science", "Social Science"],
    color: "bg-blue-500",
  },
  {
    title: "Class 11 & 12 - Science",
    subtitle: "PCM / PCB Stream",
    description: "Expert coaching for Science stream students preparing for boards and competitive exams.",
    icon: FlaskConical,
    badge: "Science Stream",
    subjects: ["Physics", "Chemistry", "Biology", "Mathematics", "English"],
    color: "bg-emerald-500",
  },
  {
    title: "Class 11 & 12 - Commerce",
    subtitle: "Commerce Stream",
    description: "Comprehensive preparation for Commerce students with practical accounting skills.",
    icon: Calculator,
    badge: "Commerce Stream",
    subjects: ["Accountancy", "Business Studies", "Economics", "English"],
    color: "bg-amber-500",
  },
  {
    title: "Class 11 & 12 - Arts",
    subtitle: "Humanities Stream",
    description: "In-depth study of humanities subjects with focus on analytical and writing skills.",
    icon: Globe,
    badge: "Arts Stream",
    subjects: ["History", "Political Science", "Sociology", "Economics", "English"],
    color: "bg-purple-500",
  },
  {
    title: "English Speaking Course",
    subtitle: "Communication Skills",
    description: "Build confidence in spoken English with practical training and personality development.",
    icon: Languages,
    badge: "Popular",
    subjects: ["Spoken English", "Communication Skills", "Vocabulary Building", "Personality Development", "Interview Preparation"],
    color: "bg-rose-500",
  },
  {
    title: "Basic Learning Batch",
    subtitle: "Foundation Support",
    description: "Special program for students with weak academic foundation. Low fees, high impact.",
    icon: Briefcase,
    badge: "Low Fee",
    subjects: ["Concept Clarity Focused", "Weak Foundation Support", "Affordable Program"],
    color: "bg-teal-500",
  },
  {
    title: "Doubt Classes",
    subtitle: "FREE FOR ALL",
    description: "Any student from any school can attend. No fees, no limit - only learning!",
    icon: GraduationCap,
    badge: "FREE",
    subjects: ["Open to All Students", "Any School Welcome", "No Registration Required"],
    color: "bg-green-600",
    isFree: true,
  },
]

export function CoursesSection() {
  return (
    <section id="courses" className="py-16 lg:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground hover:bg-accent">Our Programs</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4 text-balance">
            Our Courses
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Comprehensive coaching for all classes and streams. Quality education at affordable fees.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card 
              key={course.title} 
              className={`bg-card border-border hover:shadow-xl transition-all duration-300 group overflow-hidden ${course.isFree ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className={`w-12 h-12 rounded-xl ${course.color} flex items-center justify-center shadow-lg`}>
                    <course.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge 
                    variant={course.isFree ? "default" : "secondary"} 
                    className={course.isFree ? "bg-green-600 text-white hover:bg-green-600" : "bg-primary/10 text-primary hover:bg-primary/10"}
                  >
                    {course.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mt-4">
                  {course.title}
                </CardTitle>
                <p className="text-sm font-medium text-accent">{course.subtitle}</p>
                <CardDescription className="text-muted-foreground mt-2">
                  {course.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {course.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Free Doubt Classes Highlight */}
        <div className="mt-12 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 text-center text-primary-foreground">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gift className="h-8 w-8" />
            <h3 className="text-2xl font-bold">FREE Doubt Classes for Everyone!</h3>
          </div>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-6">
            Any student from any school can attend our doubt clearing sessions. No fees, no registration, no limits - just pure learning!
          </p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span>Open to All</span>
            </div>
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5" />
              <span>100% Free</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              <span>Daily Sessions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
