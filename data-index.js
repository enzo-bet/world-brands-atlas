// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  brand: { n: "Famous brands", count: 337, min: 15, person: 0, f: ["Owner", "Made by"] },
  food: { n: "Food, drink and beer brands", count: 279, min: 6, person: 0, f: ["Owner", "Made by"] },
  beauty: { n: "Cosmetics brands", count: 10, min: 4, person: 0, f: ["Owner"] },
  retail: { n: "Shops, supermarkets and department stores", count: 148, min: 10, person: 0, f: ["Founded by", "Headquarters", "Owner"] },
  hotel: { n: "Hotel chains", count: 63, min: 8, person: 0, f: ["Founded by", "Owner"] },
  airline: { n: "Airlines", count: 314, min: 25, person: 0, f: ["Hub", "Alliance"] },
  company: { n: "Big companies and conglomerates", count: 236, min: 45, person: 0, f: ["Founded by", "Headquarters", "Products"] },
  mascot: { n: "Mascots, slogans and adverts", count: 97, min: 3, person: 0, f: ["For"] },
  founder: { n: "Business founders and leaders", count: 149, min: 40, person: 1, f: ["Founded", "Awards"] }
};
