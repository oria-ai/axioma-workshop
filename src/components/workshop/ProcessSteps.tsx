import { motion } from "framer-motion";

const processSteps = [
  {
    step: 1,
    title: "בוחרים אתגר",
    imagePath: "/lovable-uploads/challenge-preview.webp"
  },
  {
    step: 2,
    title: "פוגשים את חכם - ומדייקים איתה יחד את האתגר",
    imagePath: "/lovable-uploads/bot1-preview.webp" 
  },
  {
    step: 3,
    title: "פונים לנערת הגומי - שתעזור לכם עם פתרונות יצירתיים",
    imagePath: "/lovable-uploads/bot2-preview.webp"
  },
  {
    step: 4,
    title: "איתן האנט יעזור לכם.... טוב כבר מבינים",
    imagePath: "/lovable-uploads/bot3-preview.webp"
  },
  {
    step: 5,
    title: "בסיום יוצרים מצגת ב GAMMA ושולחים אלינו",
    imagePath: "/lovable-uploads/summary-preview.webp"
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function ProcessSteps() {
  return (
    <div className="my-10">
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-2xl font-bold text-center mb-6"
      >
        טוב... שכחתי שאתם עדין לא AI
        <br />
        אז הפעם עם קצת יותר סדר ובשלבים:
      </motion.h2>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
      >
        {processSteps.map((item) => (
          <motion.div
            key={item.step}
            variants={itemVariants}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6 shadow-lg"
          >
            <div className="flex items-center mb-3">
              <span className="flex items-center justify-center bg-primary text-primary-foreground w-8 h-8 rounded-full text-sm font-bold">
                {item.step}
              </span>
              <h3 className="text-xl font-semibold mr-3">{item.title}</h3>
            </div>
            
            {item.imagePath && (
              <div className="mt-4 rounded-md overflow-hidden border border-primary/20">
                <img 
                  src={item.imagePath} 
                  alt={`Step ${item.step}`}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
