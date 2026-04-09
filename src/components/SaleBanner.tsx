import { motion } from "framer-motion";

const SaleBanner = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-sm border border-primary/30 bg-gradient-to-l from-primary/10 via-background to-background p-10 md:p-16"
        >
          <div className="absolute top-4 left-4 bg-primary text-primary-foreground font-body text-xs px-3 py-1 rounded-sm tracking-wider uppercase">
            Limited Offer
          </div>

          <div className="text-right max-w-xl mr-0 ml-auto md:ml-0 md:mr-0">
            <h2 className="font-urdu text-3xl md:text-5xl font-bold text-foreground mb-4">
              سیل: <span className="text-gold-gradient">30%</span> تک بچت
            </h2>
            <p className="font-urdu text-muted-foreground text-lg mb-8 leading-relaxed">
              اپنے پسندیدہ ڈیزائنز پر حاصل کریں خصوصی رعایت۔ یہ موقع ہاتھ سے نہ جانے دیں۔
            </p>
            <div className="flex gap-4 justify-end flex-wrap">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-primary-foreground font-urdu px-8 py-3 rounded-sm hover:bg-gold-dark transition-colors"
              >
                ابھی آرڈر کریں
              </motion.a>
              <a
                href="#"
                className="border border-border text-foreground font-urdu px-8 py-3 rounded-sm hover:border-primary hover:text-primary transition-colors"
              >
                مزید تفصیلات
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SaleBanner;
