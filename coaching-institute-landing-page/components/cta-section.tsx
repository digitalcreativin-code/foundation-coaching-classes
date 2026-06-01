import { Button } from "@/components/ui/button"
import { MessageCircle, ArrowRight, Gift } from "lucide-react"

export function CtaSection() {
  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/90 px-6 py-16 sm:px-12 sm:py-20 lg:px-16">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl" />
          
          <div className="relative text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-primary-foreground text-sm font-medium mb-6">
              <Gift className="h-4 w-4" />
              FREE Doubt Classes for Everyone!
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary-foreground mb-4 text-balance">
              Admissions Open for 2026-27
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
              Join Foundation Coaching Classes today! Quality education, experienced teachers, and affordable fees. Contact us now to enroll your child.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2 shadow-lg"
                asChild
              >
                <a href="https://wa.me/918979621629" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 gap-2"
                asChild
              >
                <a href="tel:+918979621629">
                  Call Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <p className="mt-6 text-primary-foreground/70 text-sm">
              Location: Jamalpur, Aligarh | Call: +91 89796 21629 / +91 86302 90647
            </p>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-primary-foreground">5K+</p>
                <p className="text-sm text-primary-foreground/70">Students Enrolled</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary-foreground">95%</p>
                <p className="text-sm text-primary-foreground/70">Success Rate</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary-foreground">15+</p>
                <p className="text-sm text-primary-foreground/70">Expert Teachers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary-foreground">10+</p>
                <p className="text-sm text-primary-foreground/70">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
