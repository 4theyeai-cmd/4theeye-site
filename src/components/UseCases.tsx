import { Building2, GraduationCap, ShoppingBag, HeartPulse, Eye, Phone } from "lucide-react";

const useCases = [
  {
    icon: Building2,
    title: "بانکداری",
    description: "مشاوره مالی و خدمات بانکی",
  },
  {
    icon: GraduationCap,
    title: "آموزش",
    description: "آموزش آنلاین و راهنمایی تحصیلی",
  },
  {
    icon: ShoppingBag,
    title: "فروشگاه‌ها",
    description: "راهنمایی خرید و پشتیبانی مشتری",
  },
  {
    icon: HeartPulse,
    title: "سلامت",
    description: "مشاوره پزشکی و پیگیری سلامتی",
  },
  {
    icon: Eye,
    title: "کسب و کار",
    description: "مدیریت امور و بهبود بهره‌وری",
  },
  {
    icon: Phone,
    title: "پشتیبانی",
    description: "پاسخگویی و حل مشکلات مشتریان",
  },
];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            موارد استفاده Avatar های هوش مصنوعی
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Avatar های ما در صنایع مختلف کاربرد دارند
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative p-8 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_30px_hsl(16_100%_60%/0.2)] animate-fade-in overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <useCase.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{useCase.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
