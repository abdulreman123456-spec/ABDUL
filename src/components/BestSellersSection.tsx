import { motion } from "framer-motion";
import executiveImg from "@/assets/executive-classic.jpg";
import embroideredImg from "@/assets/embroidered.jpg";

const BestSellersSection = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <h2 className="font-urdu text-3xl md:text-4xl font-bold text-foreground mb-3">بہترین فروخت</h2>
          <p className="font-urdu text-muted-foreground text-lg">ہمارے وہ ڈیزائن جو ہمیشہ سے پسند کیے گئے ہیں۔</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group overflow-hidden rounded-sm aspect-square"
          >
            <img src={executiveImg} alt="ایگزیکٹو کلاسک" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" width={640} height={640} />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute bottom-8 right-8 text-right">
              <h3 className="font-urdu text-2xl text-foreground font-bold mb-3">ایگزیکٹو کلاسک</h3>
              <a href="#" className="inline-block border border-primary text-primary font-urdu px-6 py-2 rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors text-sm">
                ابھی خریدیں
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative group overflow-hidden rounded-sm aspect-square"
          >
            <img src={embroideredImg} alt="امبرائڈرڈ کلیکشن" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" width={640} height={640} />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute bottom-8 right-8 text-right">
              <h3 className="font-urdu text-2xl text-foreground font-bold mb-3">امبرائڈرڈ کلیکشن</h3>
              <a href="#" className="inline-block border border-primary text-primary font-urdu px-6 py-2 rounded-sm hover:bg-primary hover:text-primary-foreground transition-colors text-sm">
                دیکھیں
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BestSellersSection;
