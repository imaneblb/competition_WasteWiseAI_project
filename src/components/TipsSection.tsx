import { Lightbulb, Leaf, Recycle, Sprout, Droplets, Trees } from "lucide-react";
import { useState } from "react";

const tips = [
  {
    icon: <Leaf className="h-5 w-5 text-green-600" />,
    title: "Brown to Green Ratio",
    content: "A good compost mix has 3 parts brown (dry leaves, cardboard) to 1 part green (food scraps, grass)",
  },
  {
    icon: <Sprout className="h-5 w-5 text-emerald-600" />,
    title: "Vertical Farming",
    content: "Compost from your waste can be used directly in vertical farming systems - 90% less water than traditional farming!",
  },
  {
    icon: <Droplets className="h-5 w-5 text-blue-600" />,
    title: "Coffee Grounds Power",
    content: "Coffee grounds are excellent nitrogen-rich additions to compost and worms love them!",
  },
  {
    icon: <Recycle className="h-5 w-5 text-purple-600" />,
    title: "What NOT to Compost",
    content: "Avoid: meat, dairy, oils, diseased plants, and pet waste - they attract pests and create odors.",
  },
  {
    icon: <Trees className="h-5 w-5 text-teal-600" />,
    title: "Compost & Climate",
    content: "Composting reduces methane emissions from landfills by 50%! Every kg of compost = 1kg CO2 saved.",
  },
  {
    icon: <Lightbulb className="h-5 w-5 text-yellow-600" />,
    title: "Quick Compost Hack",
    content: "Smaller pieces decompose faster! Chop your waste into 1-2 inch pieces for rapid composting.",
  },
];

const TipsSection = () => {
  const [currentTip, setCurrentTip] = useState(0);

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length);
  };

  return (
    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold text-gray-800">🌱 Eco Tip</h3>
        </div>
        <button
          onClick={nextTip}
          className="text-xs text-green-600 hover:text-green-700 font-medium"
        >
          Next Tip →
        </button>
      </div>
      
      <div className="flex items-start gap-3">
        <div className="mt-1">{tips[currentTip].icon}</div>
        <div>
          <p className="font-medium text-gray-800 text-sm">{tips[currentTip].title}</p>
          <p className="text-gray-600 text-sm mt-1">{tips[currentTip].content}</p>
        </div>
      </div>
      
      {/* Tip indicators */}
      <div className="flex justify-center gap-1 mt-4">
        {tips.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTip(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === currentTip ? 'w-4 bg-green-500' : 'w-1.5 bg-green-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TipsSection;