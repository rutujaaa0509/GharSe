// app/theme.ts
export const colors = {
  primary: "#FF6B35",   // Orange 🍊 (brand / buttons)
  accent: "#FFD93D",    // Yellow 🌟 (highlights)
  danger: "#E63946",    // Red ❤️ (alerts / delete)
  aboli: "#FF6F91",     // Soft aboli pinkish shade 🌸
  background: "#FFFFFF", // White 🤍 (clean base)
  textDark: "#2D2D2D",   // Dark text
  textLight: "#777777",  // Muted gray text
  white: '#FFFFFF',  // Ensure this is defined
  text: '#333',
  secondary: '#6200EE',
};

export const typography = {
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.primary,
  },
  subHeader: {
    fontSize: 18,
    fontWeight: "500",
    color: colors.textDark,
  },
  body: {
    fontSize: 16,
    color: colors.textDark,
  },
};

export const emojis = {
  food: "🍛🍴🥘",
  welcome: "👨‍🍳👩‍🍳",
  hungry: "😋",
};
