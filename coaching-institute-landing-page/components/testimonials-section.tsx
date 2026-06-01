"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Mohammad Faizan",
    role: "Class 10 Student",
    result: "95% in Board Exams",
    content: "Foundation Coaching Classes helped me understand difficult concepts easily. The teachers are very supportive and always available for doubt clearing. I improved from 75% to 95%!",
    initials: "MF",
  },
  {
    name: "Ayaan Khan",
    role: "Class 12 Science",
    result: "AIR 5000 in JEE Mains",
    content: "The Physics and Chemistry teachers are amazing. They made complex topics simple. The regular tests helped me track my progress. Highly recommended for Science students!",
    initials: "AK",
  },
  {
    name: "Sana Parveen",
    role: "Class 12 Commerce",
    result: "State Topper in Accounts",
    content: "Best coaching for Commerce students. Accountancy sir&apos;s teaching method is unique and easy to understand. I scored 100/100 in Accounts thanks to Foundation Coaching Classes.",
    initials: "SP",
  },
  {
    name: "Abdul Rehman",
    role: "Class 9 Student",
    result: "School Topper",
    content: "I was very weak in Maths but after joining here, I became the school topper! The teachers give personal attention and the study material is excellent.",
    initials: "AR",
  },
  {
    name: "Ayesha Khan",
    role: "English Speaking Course",
    result: "Got Campus Placement",
    content: "The English speaking course transformed my confidence. I could barely speak in front of others, but now I&apos;ve cleared multiple interviews. Life-changing experience!",
    initials: "AK",
  },
  {
    name: "Zaid Ali",
    role: "Class 8 Student",
    result: "Olympiad Gold Medalist",
    content: "The foundation they build is amazing. I won Gold in Science Olympiad because of their extra guidance. The doubt classes are really helpful - and they&apos;re free!",
    initials: "ZA",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground hover:bg-accent">Success Stories</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4 text-balance">
            Our Students&apos; Achievements
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Hear from our students and parents about their journey with Foundation Coaching Classes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  &quot;{testimonial.content}&quot;
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                    {testimonial.result}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
