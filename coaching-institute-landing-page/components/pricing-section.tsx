import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Sparkles } from "lucide-react"

const pricingPlans = [
  {
    classes: "Class 5-7",
    price: "600",
    features: ["All Subjects", "Weekly Tests", "Doubt Sessions", "Study Material"],
    popular: false,
  },
  {
    classes: "Class 8",
    price: "800",
    features: ["All Subjects", "Weekly Tests", "Doubt Sessions", "Board Prep Start"],
    popular: false,
  },
  {
    classes: "Class 9-10",
    price: "1,500",
    features: ["All Subjects", "Board Preparation", "Mock Tests", "Personal Attention"],
    popular: true,
  },
  {
    classes: "Class 11-12",
    subtitle: "Science / Commerce / Arts",
    price: "800",
    features: ["Stream Specific", "Board Focus", "Competitive Prep", "Career Guidance"],
    popular: false,
  },
  {
    classes: "English Speaking",
    price: "800",
    features: ["Spoken English", "Communication", "Interview Prep", "Personality Dev"],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="fees" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground hover:bg-accent">Affordable Education</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4 text-balance">
            Monthly Fees
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Quality education at affordable prices. Invest in your child&apos;s future without breaking the bank.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {pricingPlans.map((plan) => (
            <Card 
              key={plan.classes} 
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl ${
                plan.popular 
                  ? 'border-primary ring-2 ring-primary shadow-lg scale-105' 
                  : 'border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <Badge className="rounded-none rounded-bl-lg bg-accent text-accent-foreground">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-lg font-semibold text-foreground">
                  {plan.classes}
                </CardTitle>
                {plan.subtitle && (
                  <p className="text-xs text-muted-foreground">{plan.subtitle}</p>
                )}
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-4">
                  <span className="text-3xl font-bold text-primary">₹{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-muted-foreground">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          * Basic Learning Batch available at special discounted rates for students with financial constraints.
        </p>
      </div>
    </section>
  )
}
