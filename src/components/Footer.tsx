const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-right">
          {/* Brand */}
          <div>
            <h3 className="font-urdu text-2xl font-bold text-primary mb-4">آرکیٹیکچرل اٹلیئر</h3>
            <p className="font-urdu text-muted-foreground leading-relaxed">
              مردانہ فیشن میں معیار اور خوبصورتی کا سنگم۔ ہم صرف لباس نہیں، شخصیت بناتے ہیں۔
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-urdu text-lg font-bold text-foreground mb-4">رابطہ کریں</h4>
            <ul className="space-y-2 font-urdu text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">واٹس ایپ</li>
              <li className="hover:text-primary transition-colors cursor-pointer">فیس بک</li>
              <li className="hover:text-primary transition-colors cursor-pointer">انسٹاگرام</li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-urdu text-lg font-bold text-foreground mb-4">معلومات</h4>
            <ul className="space-y-2 font-urdu text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">شپنگ پالیسی</li>
              <li className="hover:text-primary transition-colors cursor-pointer">تبدیلی کی شرائط</li>
              <li className="hover:text-primary transition-colors cursor-pointer">نیوز لیٹر</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="font-urdu text-muted-foreground text-sm">
            © ۲۰۲۴ آرکیٹیکچرل اٹلیئر۔ جملہ حقوق محفوظ ہیں۔
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
