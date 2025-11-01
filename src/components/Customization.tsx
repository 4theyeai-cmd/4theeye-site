import { Palette, Mic, Brain, BookOpen } from "lucide-react";
import aiBrainImage from "@/assets/ai-brain.jpg";

const customizations = [
  {
    icon: Palette,
    title: "ظاهر و پوشش",
    description: "طراحی کامل شکل، لباس و ظاهر Avatar خود",
  },
  {
    icon: Mic,
    title: "صدا و زبان",
    description: "انتخاب صدا، لهجه و زبان‌های مختلف",
  },
  {
    icon: Brain,
    title: "شخصیت و رفتار",
    description: "تعیین شخصیت، لحن و سبک گفتگو",
  },
  {
    icon: BookOpen,
    title: "پایگاه دانش",
    description: "آموزش اطلاعات تخصصی به Avatar",
  },
];

const Customization = () => {
  return (
    <section id="customize" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <span className="text-primary font-semibold text-lg">سفارشی‌سازی کامل</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Avatar های تعاملی طراحی شده برای شما
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            شما تعیین می‌کنید که Avatar شما چگونه باشد
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            {customizations.map((item, index) => (
              <div
                key={index}
                className="group p-6 bg-card/50 rounded-2xl border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_20px_hsl(16_100%_60%/0.15)] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="relative animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-3xl" />
            <img
              src={aiBrainImage}
              alt="AI Brain"
              className="relative rounded-3xl shadow-2xl border border-border/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Customization;
