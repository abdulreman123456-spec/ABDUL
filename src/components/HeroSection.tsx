import { motion } from "framer-motion";
import heroImg from "@/assets/hero-suit.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="شاہکار سوٹ"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/80 to-background/40" />
      </div>

      <div className="relative container mx-auto px-4 flex flex-col items-end text-right">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <p className="text-primary font-body text-sm tracking-widest mb-4 uppercase">
            آرکیٹیکچرل اٹلیئر
          </p>
          <h2 className="text-primary/80 font-body text-lg mb-2 tracking-wider">
            Bespoke Excellence
          </h2>
          <h1 className="font-urdu text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
            جدید تراش، <br />
            <span className="text-gold-gradient">کلاسک فنکاری۔</span>
          </h1>
          <p className="font-urdu text-muted-foreground text-lg md:text-xl leading-relaxed mb-10 max-w-lg mr-auto">
            آرکیٹیکچرل اٹلیئر پیش کرتا ہے مردانہ لباس کا ایک شاہکار مجموعہ، جہاں ہر سلائی ایک کہانی سناتی ہے۔
          </p>
          <motion.a
            href="#new-stock"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-primary text-primary-foreground font-urdu text-lg px-10 py-4 rounded-sm hover:bg-gold-dark transition-colors"
          >
            نیا اسٹاک دیکھیں
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
