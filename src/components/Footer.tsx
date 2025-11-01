import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AI Avatar
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              نسل جدید دستیاران دیجیتال با هوش مصنوعی پیشرفته
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">محصول</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground transition-colors">ویژگی‌ها</a></li>
              <li><a href="#customize" className="hover:text-foreground transition-colors">سفارشی‌سازی</a></li>
              <li><a href="#use-cases" className="hover:text-foreground transition-colors">موارد استفاده</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">قیمت‌گذاری</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">شرکت</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">درباره ما</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">بلاگ</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">تماس</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">شغل‌ها</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">ارتباط با ما</h3>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 AI Avatar. تمام حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
