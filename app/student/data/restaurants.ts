export const RESTAURANTS = [
  {
    id: "1",
    name: "HomeBite",
    img: require("../../../assets/images/newimages/homebite_pic.webp"),
    cuisine: "North Indian",
    rating: 4.6,
    time: "25–30 min",
    priceDay: 110,

    weeklyMenu: {
      Monday: { lunch: ["Roti", "Sabji", "Dal"], dinner: ["Roti", "Paneer"] },
      Tuesday: { lunch: ["Paratha", "Curd"], dinner: ["Roti", "Chole"] },
      Wednesday: { lunch: ["Paneer", "Rice"], dinner: ["Roti", "Dal"] },
      Thursday: { lunch: ["Khichdi", "Salad"], dinner: ["Roti", "Veg Curry"] },
      Friday: { lunch: ["Chole", "Rice"], dinner: ["Roti", "Jeera Rice"] },
      Saturday: { lunch: ["Veg Pulao"], dinner: ["Roti", "Paneer"] },
      Sunday: { lunch: ["Special Thali"], dinner: ["Special Dinner"] },
    },

    weeklyMenuImages: {
      Monday: require("../../../assets/images/week/homebite_monday.jpg"),
      Tuesday: require("../../../assets/images/week/homebite_tue.jpg"),
      Wednesday: require("../../../assets/images/week/homebite_wed.jpg"),
      Thursday: require("../../../assets/images/week/homebite_thrus.jpg"),
      Friday: require("../../../assets/images/week/homebite_fri.jpg"),
      Saturday: require("../../../assets/images/week/homebite_sat.jpg"),
      Sunday: require("../../../assets/images/week/homebite_sun.webp"),
    },
  },

  {
    id: "2",
    name: "MyKitchen Mess",
    img: require("../../../assets/images/newimages/mykitchen_pic.jpg"),
    cuisine: "Gujarati",
    rating: 4.4,
    time: "20–25 min",
    priceDay: 100,

    weeklyMenu: {
      Monday: { lunch: ["Gujarati Kadhi", "Rice"], dinner: ["Thepla"] },
      Tuesday: { lunch: ["Poori", "Sabji"], dinner: ["Khichdi"] },
      Wednesday: { lunch: ["Thepla", "Curd"], dinner: ["Dal Rice"] },
      Thursday: { lunch: ["Sabji", "Chapati"], dinner: ["Dal Rice"] },
      Friday: { lunch: ["Besan Chilla"], dinner: ["Vegetable Curry"] },
      Saturday: { lunch: ["Paneer Bhurji"], dinner: ["Chapati", "Dal"] },
      Sunday: { lunch: ["Puran Poli"], dinner: ["Special Gujarati Thali"] },
    },

    weeklyMenuImages: {
      Monday: require("../../../assets/images/week/mkm_mon.jpg"),
      Tuesday: require("../../../assets/images/week/mkm_tue.webp"),
      Wednesday: require("../../../assets/images/week/mkm_wed.webp"),
      Thursday: require("../../../assets/images/week/mkm_thu.jpg"),
      Friday: require("../../../assets/images/week/mkm_fri.jpg"),
      Saturday: require("../../../assets/images/week/mkm_sat.jpg"),
      Sunday: require("../../../assets/images/week/mkm_sun.webp"),
    },
  },

  {
    id: "3",
    name: "Food Mumma",
    img: require("../../../assets/images/newimages/foodmumma_pic.jpg"),
    cuisine: "Maharashtrian",
    rating: 4.7,
    time: "30–35 min",
    priceDay: 120,

    weeklyMenu: {
      Monday: { lunch: ["Besan Chilla"], dinner: ["Chapati", "Bhaji"] },
      Tuesday: { lunch: ["Kadhai Paneer"], dinner: ["Roti"] },
      Wednesday: { lunch: ["Chicken Curry"], dinner: ["Parotta"] },
      Thursday: { lunch: ["Pav Bhaji"], dinner: ["Tawa Pulao"] },
      Friday: { lunch: ["Sabji", "Rice"], dinner: ["Dal Rice"] },
      Saturday: { lunch: ["Masala Dosa"], dinner: ["Idli Sambar"] },
      Sunday: { lunch: ["Special Meal"], dinner: ["Special Dinner"] },
    },

    weeklyMenuImages: {
      Monday: require("../../../assets/images/week/fm_mon.jpg"),
      Tuesday: require("../../../assets/images/week/fm_tue.webp"),
      Wednesday: require("../../../assets/images/week/fm_wed.jpg"),
      Thursday: require("../../../assets/images/week/fm_thu.jpg"),
      Friday: require("../../../assets/images/week/fm_fri.jpg"),
      Saturday: require("../../../assets/images/week/fm_sat.jpg"),
      Sunday: require("../../../assets/images/week/fm_sun.jpg"),
    },
  },

  {
    id: "4",
    name: "Annapurna Maa ki Rasaoi",
    img: require("../../../assets/images/newimages/annapurna_pic.png"),
    cuisine: "Maharashtrian",
    rating: 4.5,
    time: "20–25 min",
    priceDay: 100,

    weeklyMenu: {
      Monday: { lunch: ["Pithla", "Bhakri"], dinner: ["Chapati", "Dal"] },
      Tuesday: { lunch: ["Vangi Bhath"], dinner: ["Rice", "Dal"] },
      Wednesday: { lunch: ["Sabji"], dinner: ["Chapati"] },
      Thursday: { lunch: ["Misal Pav"], dinner: ["Light Dinner"] },
      Friday: { lunch: ["Dal Fry", "Rice"], dinner: ["Chapati"] },
      Saturday: { lunch: ["Aloo Paratha"], dinner: ["Curd"] },
      Sunday: { lunch: ["Mutton Thali"], dinner: ["Special Dinner"] },
    },

    weeklyMenuImages: {
      Monday: require("../../../assets/images/week/stc_mon.jpg"),
      Tuesday: require("../../../assets/images/week/stc_tue.jpg"),
      Wednesday: require("../../../assets/images/week/stc_wed.webp"),
      Thursday: require("../../../assets/images/week/stc_thu.jpg"),
      Friday: require("../../../assets/images/week/stc_fri.jpg"),
      Saturday: require("../../../assets/images/week/stc_sat.jpg"),
      Sunday: require("../../../assets/images/week/stc_sun.jpg"),
    },
  },

  {
    id: "5",
    name: "Prerna Mess",
    img: require("../../../assets/images/newimages/prernamess_pic2.jpg"),
    cuisine: "North Indian",
    rating: 4.8,
    time: "35–40 min",
    priceDay: 130,

    weeklyMenu: {
      Monday: { lunch: ["Kofta Curry"], dinner: ["Roti"] },
      Tuesday: { lunch: ["Palak Paneer"], dinner: ["Roti"] },
      Wednesday: { lunch: ["Veg Biryani"], dinner: ["Raita"] },
      Thursday: { lunch: ["Rajma Chawal"], dinner: ["Jeera Rice"] },
      Friday: { lunch: ["Chole Kulche"], dinner: ["Light Dinner"] },
      Saturday: { lunch: ["Dum Aloo"], dinner: ["Rice"] },
      Sunday: { lunch: ["Deluxe Thali"], dinner: ["Special Dinner"] },
    },

    weeklyMenuImages: {
      Monday: require("../../../assets/images/week/pm_mon.jpg"),
      Tuesday: require("../../../assets/images/week/pm_tue.jpg"),
      Wednesday: require("../../../assets/images/week/pm_wed.webp"),
      Thursday: require("../../../assets/images/week/pm_thu.jpg"),
      Friday: require("../../../assets/images/week/pm_fri.jpg"),
      Saturday: require("../../../assets/images/week/pm_sat.jpg"),
      Sunday: require("../../../assets/images/week/pm_sun.jpg"),
    },
  },
];
