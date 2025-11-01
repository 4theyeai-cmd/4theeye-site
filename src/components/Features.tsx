import { Eye, Users, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "پاسخگویی لحظه‌ای",
    description: "دسترسی 24/7 به پشتیبانی و راهنمایی",
  },
  {
    icon: Users,
    title: "خدمات مشتری‌محور",
    description: "تجربه شخصی‌سازی شده برای هر کاربر",
  },
  {
    icon: Zap,
    title: "کارایی عملیاتی",
    description: "بهینه‌سازی فرآیندها و کاهش هزینه‌ها",
  },
  {
    icon: Globe,
    title: "پشتیبانی چندزبانه",
    description: "ارتباط به تمام زبان‌های دنیا",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            چگونه هوش مصنوعی را بهبود می‌بخشد
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            با Avatar های هوش مصنوعی، تجربه کاربری را به سطح جدیدی ارتقا دهید
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all hover:shadow-[0_0_30px_hsl(16_100%_60%/0.2)] animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
