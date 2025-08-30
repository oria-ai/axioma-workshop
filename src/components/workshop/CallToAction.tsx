
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function CallToAction() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="text-center max-w-2xl mx-auto my-12 py-8"
    >
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-2xl font-bold mb-8"
      >
        מוכנים?
      </motion.p>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-xl mb-8"
      >
        בואו נצלול פנימה, נגלה את הקסם של הבינה המלאכותית, ונוביל יחד את המהפכה הדיגיטלית
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.7 }}
      >
        <Button 
          asChild
          size="lg"
          className="text-lg px-8 py-6 rtl"
        >
          <Link to="/workshop">
            <span>להתחיל את המסע</span>
            <ArrowRight className="mr-2 w-6 h-6" />
          </Link>
        </Button>
      </motion.div>
    </motion.div>
  );
}
