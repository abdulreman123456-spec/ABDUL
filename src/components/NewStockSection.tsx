import { motion } from "framer-motion";
import blackSuit from "@/assets/black-suit.jpg";
import navyShalwar from "@/assets/navy-shalwar.jpg";
import charcoalLinen from "@/assets/charcoal-linen.jpg";

const products = [
  { img: blackSuit, name: "شاہکار بلیک سوٹ", price: "RS. 45,000", badge: "نیا" },
  { img: navyShalwar, name: "رائل نیوی شلوار قمیض", price: "RS. 18,500", badge: null },
  { img: charcoalLinen, name: "پریمیم چارکول لینن", price: "RS. 12,000", badge: null },
];

const NewStockSection = () => {
  return (
    <section id="new-stock" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <a href="#" className="text-primary font-urdu text-sm hover:underline">تمام دیکھیں</a>
          <h2 className="font-urdu text-3xl md:text-4xl font-bold text-foreground">نیا اسٹاک</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-sm bg-secondary aspect-[3/4] mb-4">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={640}
                  height={800}
                />
                {product.badge && (
                  <span className="absolute top-4 right-4 bg-primary text-primary-foreground font-urdu text-xs px-3 py-1 rounded-sm">
                    {product.badge}
                  </span>
                )}
              </div>
              <h3 className="font-urdu text-lg text-foreground mb-1">{product.name}</h3>
              <p className="font-body text-primary font-medium">{product.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewStockSection;
