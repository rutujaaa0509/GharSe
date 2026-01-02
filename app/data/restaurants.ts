// 📂 gharse-app/app/data/restaurants.ts
// Updated restaurants with TODAY MENU (with dish prices)
// LOCAL IMAGES ONLY (assets/images/newimages)

export const RESTAURANTS = [
  {
    id: "1",
    name: "HomeBite",
    cuisine: "North Indian",
    rating: 4.6,
    time: "25–30 min",
    priceDay: 110,
    priceMonth: 1799,
    imageKey: "homebite_pic",

    todayMenu: {
      lunch: [
        { name: "Paneer Masala", price: 60, veg: true },
        { name: "Dal Fry", price: 40, veg: true },
        { name: "Jeera Rice", price: 50, veg: true },
        { name: "2 Roti", price: 20, veg: true },
      ],
      dinner: [
        { name: "Aloo Mutter", price: 55, veg: true },
        { name: "Kadhi", price: 40, veg: true },
        { name: "Rice", price: 45, veg: true },
        { name: "3 Roti", price: 25, veg: true },
      ],
    },
  },

  {
    id: "2",
    name: "MyKitchen Mess",
    cuisine: "Gujarati",
    rating: 4.4,
    time: "20–25 min",
    priceDay: 100,
    priceMonth: 1699,
    imageKey: "mykitchen_pic",

    todayMenu: {
      lunch: [
        { name: "Gujarati Kadhi", price: 45, veg: true },
        { name: "Khichdi", price: 50, veg: true },
        { name: "Sabzi", price: 40, veg: true },
        { name: "2 Roti", price: 15, veg: true },
      ],
      dinner: [
        { name: "Sev Tamatar", price: 50, veg: true },
        { name: "Rice", price: 40, veg: true },
        { name: "3 Roti", price: 20, veg: true },
      ],
    },
  },

  {
    id: "3",
    name: "Food Mumma",
    cuisine: "South Indian",
    rating: 4.7,
    time: "30–35 min",
    priceDay: 120,
    priceMonth: 1999,
    imageKey: "foodmumma_pic",

    todayMenu: {
      lunch: [
        { name: "Sambar Rice", price: 55, veg: true },
        { name: "Curd Rice", price: 45, veg: true },
        { name: "Papad", price: 10, veg: true },
      ],
      dinner: [
        { name: "Chapati", price: 8, veg: true },
        { name: "Veg Kurma", price: 60, veg: true },
        { name: "Lemon Rice", price: 50, veg: true },
      ],
    },
  },

  {
    id: "4",
    name: "Annapurna Tiffin Service",
    cuisine: "Maharashtrian",
    rating: 4.5,
    time: "20–25 min",
    priceDay: 100,
    priceMonth: 1699,
    imageKey: "annapurna_pic",

    todayMenu: {
      lunch: [
        { name: "Bhakri", price: 20, veg: true },
        { name: "Pithla", price: 40, veg: true },
        { name: "Rice", price: 40, veg: true },
        { name: "Solkadhi", price: 20, veg: true },
      ],
      dinner: [
        { name: "Chapati", price: 8, veg: true },
        { name: "Masala Sabji", price: 45, veg: true },
        { name: "Dal Fry", price: 40, veg: true },
      ],
    },
  },

  {
    id: "5",
    name: "Prerna Mess",
    cuisine: "North Indian",
    rating: 4.8,
    time: "35–40 min",
    priceDay: 130,
    priceMonth: 2099,
    imageKey: "prernamess_pic2",

    todayMenu: {
      lunch: [
        { name: "Kofta Curry", price: 65, veg: true },
        { name: "Rice", price: 45, veg: true },
        { name: "Dal Tadka", price: 40, veg: true },
        { name: "2 Roti", price: 20, veg: true },
      ],
      dinner: [
        { name: "Paneer Masala", price: 60, veg: true },
        { name: "Jeera Rice", price: 50, veg: true },
        { name: "3 Roti", price: 25, veg: true },
      ],
    },
  },
];
