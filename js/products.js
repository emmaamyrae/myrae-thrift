const PRODUCTS_DATA = [
  // --- ADULTS (10 Items) ---
  {
    id: "mt-01",
    name: "Classic Denim Jacket (Unisex)",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 18,
    badge: "Thrift Gem",
    size: "L",

    image: "shopping.jpeg",
    description: "High-quality pre-loved medium-wash denim jacket suitable for all genders."
  },
  {
    id: "mt-02",
    name: "Vintage Oversized Cable Knit Sweater",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 1550,
    badge: "Cozy Thrift",
    size: "L,XL ,XXL",

    image: "mt02.jpeg",
    description: "Thick chunky knit wool-blend sweater ideal for chilly weather."
  },
  {
    id: "mt-03",
    name: "Tailored Smart Casual Blazer",
    category: "adults",
    gender: "men",
    ageGroup: "Adults",
    price: 2400,
    badge: "Workwear",
    size: "M,L",
  
    image: "mt03.jpeg",
    description: "Structured wool-blend blazer with subtle lining, perfect for office or casual smart looks."
  },
  {
    id: "mt-04",
    name: "Classic Plaid Flannel Button-Up",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 1100,
    badge: "Everyday",
    size: "L",
   
    image: "mt04.jpeg",
    description: "Soft brushed cotton flannel shirt in dark green and navy pattern."
  },
  {
    id: "mt-05",
    name: "Straight-Leg Raw Hem Jeans",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 1650,
    badge: "Denim",
    size: "32/32",
  
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600",
    description: "100% heavy cotton denim trousers with a modern relaxed straight cut."
  },
  {
    id: "mt-06",
    name: "Waterproof Casual Utility Parka",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 2800,
    badge: "Outerwear",
    size: "XL",
  
    image: "mt06.jpeg",
    description: "Durable hooded parka with multiple functional utility pockets and zip lining."
  },
  {
    id: "mt-07",
    name: "Ribbed Cotton Turtleneck Top",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 950,
    badge: "Basics",
    size: "S",

    image: "mt07.jpeg",
    description: "Soft stretch turtleneck top, essential layer for year-round styling."
  },
  {
    id: "mt-08",
    name: "Unisex Heavyweight Cotton Tee 3-Pack",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 1350,
    badge: "Value Pack",
    size: "M",
 
    image: "mt08.jpeg",
    description: "Set of three high-density solid crewneck t-shirts (White, Black, Navy)."
  },
  {
    id: "mt-09",
    name: "Casual Relaxed Fit Chinos",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 1400,
    badge: "Smart Casual",
    size: "34",
 
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=600",
    description: "Comfortable khaki chino trousers with flat front design."
  },
  {
    id: "mt-10",
    name: "Lightweight Breathable Windbreaker",
    category: "adults",
    gender: "Unisex",
    ageGroup: "Adults",
    price: 1750,
    badge: "Activewear",
    size: "L",

    image: "mt10.jpeg",
    description: "Zip-up nylon windbreaker with elastic waistband and hideaway hood."
  },

  // --- SENIORS & ADAPTIVE (10 Items) ---
  {
    id: "mt-11",
    name: "Senior Easy-Snap Adaptive Oxford Shirt",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1450,
    badge: "Adaptive",
    size: "XL",
   
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600",
    description: "Designed with subtle magnetic front closures and relaxed cuffs for stress-free dressing."
  },
  {
    id: "mt-12",
    name: "Elastic Waist Stretch Chino Trousers",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1600,
    badge: "Comfort Fit",
    size: "36-38",
  
    image: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&q=80&w=600",
    description: "Easy pull-on stretch cotton trousers crafted for maximum mobility and seating comfort."
  },
  {
    id: "mt-13",
    name: "Front-Zip Warm Cardigan Sweater",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1300,
    badge: "Easy Dress",
    size: "L",
   
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=600",
    description: "Soft knit sweater featuring a smooth glide ring-zipper pull for easy opening."
  },
  {
    id: "mt-14",
    name: "Adaptive Side-Velcro Sweatpants",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1250,
    badge: "Adaptive",
    size: "L",
 
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&q=80&w=600",
    description: "Fleece track pants with full side Velcro openings for effortless dressing."
  },
  {
    id: "mt-15",
    name: "Breathable Non-Slip Memory Foam Shoes",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1950,
    badge: "Supportive",
    size: "38,39,41,42,43 EU",
    condition: "Excellent",
    image: "/IMAGES/mt15.jpeg",
    description: "Wide-fit slip-on shoes with high-grip rubber soles and cushioned insoles."
  },
  {
    id: "mt-16",
    name: "Soft Thermal Layer Long-Sleeve Set",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1100,
    badge: "Warmth",
    size: "all sizes ",
        image: "mt16.jpeg",
    description: "Tagless, ultra-soft waffle knit thermal base layer that won't irritate sensitive skin."
  },
  {
    id: "mt-17",
    name: "Magnetic Closure Casual Denim Shirt",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1500,
    badge: "Adaptive",
    size: "M",
   
    image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&q=80&w=600",
    description: "Classic casual denim shirt modified with hidden magnetic snap fasteners."
  },
  {
    id: "mt-18",
    name: "Plush Fleece Wrap Shawl / Poncho",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1200,
    badge: "Cozy Thrift",
    size: "Free Size",

    image: "mt18.jpeg",
    description: "Easy pull-over fleece wrap shawl providing lightweight warmth without heavy sleeves."
  },
  {
    id: "mt-19",
    name: "Soft Grip Adjustable House Slippers",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 850,
    badge: "Comfort",
    size: "40 EU",

    image: "mt19.jpeg",
    description: "Velcro adjustable footwear with non-skid tread designed for indoor safety."
  },
  {
    id: "mt-20",
    name: "Open-Back Adaptive Casual Top",
    category: "seniors",
    gender: "Unisex",
    ageGroup: "Seniors",
    price: 1350,
    badge: "Adaptive",
    size: "L",
    
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600",
    description: "Features generous back shoulder overlap with snap fasteners for seated dressing."
  },

  // --- YOUTH & TEENS (10 Items) ---
  {
    id: "mt-21",
    name: "Youth Graphic Vintage Hoodie",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1200,
    badge: "Trending",
    size: "M",
    image: "mt21.jpeg",
    description: "Soft pre-washed streetwear hoodie with a retro chest print."
  },
  {
    id: "mt-22",
    name: "Distressed Wash Cargo Pants",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1450,
    badge: "Streetwear",
    size: "30",
   
    image: "mt22.jpeg",
    description: "Multi-pocket baggy utility cargo trousers in olive green thrift wash."
  },
  {
    id: "mt-23",
    name: "Retro Colorblock Windbreaker Jacket",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1650,
    badge: "90s Vintage",
    size: "S",
    
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&q=80&w=600",
    description: "Authentic retro 90s style nylon shell jacket with bold geometric colors."
  },
  {
    id: "mt-24",
    name: "Oversized Graphic Band Tee",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 800,
    badge: "Thrift Gem",
    size: "L",

    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600",
    description: "Heavy wash cotton graphic tee with drop shoulders."
  },
  {
    id: "mt-25",
    name: "High-Waisted Mom Fit Jeans",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1500,
    badge: "Denim",
    size: "28",

    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600",
    description: "Classic high-rise light wash denim jeans with tapered legs."
  },
  {
    id: "mt-26",
    name: "Cropped Fleece Zip Sweater",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1100,
    badge: "Casual",
    size: "S",

    image: "mt26.jpeg",
    description: "Warm fleece quarter-zip pullover in pastel tone."
  },
  {
    id: "mt-27",
    name: "Classic Skate Canvas Sneakers",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1350,
    badge: "Footwear",
    size: "39 EU",
    
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600",
    description: "Black and white low-top canvas sneakers with durable vulcanized sole."
  },
  {
    id: "mt-28",
    name: "Corduroy Button-Down Overshirt",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1400,
    badge: "Vintage",
    size: "M",

    image: "mt28.jpeg",
    description: "Fine wale corduroy shacket in warm camel shade."
  },
  {
    id: "mt-29",
    name: "Casual Athleisure Joggers",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1000,
    badge: "Everyday",
    size: "M",
  
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&q=80&w=600",
    description: "Tapered sweatpants with drawstrings and side zip pockets."
  },
  {
    id: "mt-30",
    name: "Puffer Vest Sleeveless Jacket",
    category: "youth",
    gender: "Unisex",
    ageGroup: "Youth",
    price: 1600,
    badge: "Layering",
    size: "L",
  
    image: "mt30.jpeg",
    description: "Lightweight insulated bodywarmer vest with stand collar."
  },

  // --- KIDS & TODDLERS (10+ Items) ---
  {
    id: "mt-31",
    name: "Kids Colourblock Fleece Pullover",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 850,
    badge: "Cozy Thrift",
    size: "5-6Y",
 
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&q=80&w=600",
    description: "Durable, warm fleece pullover with elasticated cuffs for active children."
  },
  {
    id: "mt-32",
    name: "Elastic Waist Stretch Denim Joggers",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 900,
    badge: "Play-Proof",
    size: "4-5Y",
    
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&q=80&w=600",
    description: "Soft stretch denim pants with adjustable drawstring waist."
  },
  {
    id: "mt-33",
    name: "Toddler Soft Cotton Overalls",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 750,
    badge: "Adorable",
    size: "2-3Y",
   
    image: "mt33.jpeg",
    description: "Classic denim dungarees with quick-snap shoulder fasteners."
  },
  {
    id: "mt-34",
    name: "Kids Hooded Rainproof Jacket",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 1100,
    badge: "Outerwear",
    size: "7-8Y",
    
    image: "mt34.jpeg",
    description: "Water-resistant shell jacket lined with soft cotton jersey."
  },
  {
    id: "mt-35",
    name: "Animal Print Pajama Set",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 650,
    badge: "Sleepwear",
    size: "3-4Y",

    image: "mt35.jpeg",
    description: "100% organic cotton two-piece sleepwear set with tagless neck."
  },
  {
    id: "mt-36",
    name: "Kids Easy-On Velcro Trainers",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 950,
    badge: "Footwear",
    size: "28 EU",
  
    image: "mt36.jpeg",
    description: "Lightweight cushioned sneakers with double Velcro strap design."
  },
  {
    id: "mt-37",
    name: "Kids Winter Hat Gloves Scarf Set: Girls Boys Beanie Fleece Lined",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 500,
    badge: "Accessories",
    size: "One Size",

    image: "mt37.jpeg",
    description: "Soft non-itchy yarn beanie hat and matching neck warmer."
  },
  {
    id: "mt-38",
    name: "Printed Summer Graphic Tees (2-Pack)",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 700,
    badge: "Value Pack",
    size: "6-7Y",
  
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&q=80&w=600",
    description: "Two casual crewneck t-shirts with durable wash-resistant prints."
  },
  {
    id: "mt-39",
    name: "Kids Warm Puffer Coat",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 1300,
    badge: "Winter Warmth",
    size: "8-9Y",
 
    image: "mt39.jpeg",
    description: "Insulated quilted coat with fleece-lined hood."
  },
  {
    id: "mt-40",
    name: "Infant Fleece Onesie Jumpsuit",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 600,
    badge: "Infant",
    size: "12-18M",
   
    image: "mt40.jpeg",
    description: "Full-zip fleece body suit with covered feet for infants."
  },
  {
    id: "mt-41",
    name: "Kids Active Sport Shorts",
    category: "kids",
    gender: "Kids",
    ageGroup: "Kids",
    price: 550,
    badge: "Active",
    size: "7-8Y",
  
    image: "mt41.jpeg",
    description: "Quick-dry mesh shorts with elastic waistband."
  }
];

PRODUCTS_DATA.forEach(product => {
  if (!/^https?:\/\//i.test(product.image)) {
    product.image = product.image.replace(/^\/+/, "");
    if (!product.image.startsWith("IMAGES/")) {
      product.image = `IMAGES/${product.image}`;
    }
  }
});

if (typeof module !== "undefined") {
  module.exports = { PRODUCTS_DATA };
}