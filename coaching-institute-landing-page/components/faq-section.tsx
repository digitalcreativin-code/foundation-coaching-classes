import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What classes do you offer coaching for?",
    answer: "We offer coaching for Classes 5 to 12 covering all subjects. For Class 11-12, we have specialized batches for Science (PCM/PCB), Commerce, and Arts streams. We also offer English Speaking courses and special Basic Learning batches for students who need extra support.",
  },
  {
    question: "What are the monthly fees?",
    answer: "Our fees are very affordable: Class 5-7: ₹600/month, Class 8: ₹800/month, Class 9-10: ₹1,500/month, Class 11-12 (all streams): ₹800/month, English Speaking: ₹800/month. We also have special discounted rates for students from financially weaker backgrounds.",
  },
  {
    question: "What are the doubt classes? Are they really free?",
    answer: "Yes! Our doubt classes are 100% FREE for all students - even if they&apos;re not enrolled with us. Any student from any school can come and get their doubts cleared. There are no fees, no registration required, and no limits. We believe in spreading knowledge!",
  },
  {
    question: "What subjects are covered for each class?",
    answer: "For Class 5-10, we cover English, Maths, Science, and Social Science. For Class 11-12 Science: Physics, Chemistry, Biology/Maths, English. Commerce: Accountancy, Business Studies, Economics, English. Arts: History, Political Science, Sociology, Economics, English.",
  },
  {
    question: "Do you provide study materials?",
    answer: "Yes, we provide comprehensive study materials, notes, and practice papers for all subjects. Our materials are prepared by experienced teachers and are aligned with the latest syllabus and exam patterns.",
  },
  {
    question: "How are the batch sizes?",
    answer: "We maintain small batch sizes to ensure personal attention for every student. Our batches typically have 15-20 students maximum, allowing teachers to focus on individual student progress and address their specific learning needs.",
  },
  {
    question: "Do you conduct regular tests?",
    answer: "Yes, we conduct weekly tests and monthly assessments to track student progress. We also organize mock tests for board exams and provide detailed performance reports to students and parents.",
  },
  {
    question: "How can I enroll my child?",
    answer: "You can visit our coaching center directly or contact us via WhatsApp for enrollment. We also offer a free demo class so you can experience our teaching methodology before making a decision. Click the WhatsApp button to get in touch!",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-16 lg:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[300px,1fr] gap-12 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary">Help Center</Badge>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4 text-balance">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Have questions? Find answers to common queries about our courses, fees, and admission process. Still need help? Contact us on WhatsApp!
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border bg-card px-4 rounded-lg mb-2">
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline text-base font-medium py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
