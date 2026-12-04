type SampleStoreProfile = {
  vendor: string;
  locality: string;
  description: string;
  photo?: string;
  approved?: boolean;
  owner?: {
    name: string;
    role: string;
    introduction: string;
    portrait?: { url: string; position?: string; zoom?: number };
  };
  visit?: {
    publicAddress?: string;
    hours?: string;
    pickup?: string;
  };
};

export const sampleStoreProfiles: readonly SampleStoreProfile[] = [
  {
    vendor: "Corner Grocer",
    locality: "Milimani",
    description:
      "A neighbourhood grocer in Milimani stocking loose grains, sealed pantry staples and seasonal produce. Shoppers can buy smaller portions for a single meal or stock up for the week.",
    photo: "/home-vendor.webp",
    approved: true,
    owner: {
      name: "Samuel Otieno",
      role: "Owner of Corner Grocer",
      introduction:
        "If you stop by Corner Grocer, I’m usually the one behind the counter. I weigh the rice and beans myself, and if you’re cooking for one or two, I’m happy to pack a smaller portion.",
      portrait: { url: "/home-vendor.webp", position: "right", zoom: 2.8 },
    },
    visit: {
      publicAddress: "Milimani, Nakuru",
      hours: "Mon–Sat, 8:00 am–6:00 pm",
      pickup: "Available at the shop counter",
    },
  },
  {
    vendor: "Market Greens",
    locality: "Nakuru CBD",
    description:
      "A produce shop in Nakuru CBD offering seasonal fruit, bundles of fresh vegetables and pantry staples for everyday cooking.",
    approved: true,
    visit: {
      publicAddress: "Nakuru CBD",
      hours: "Mon–Sat, 7:00 am–5:00 pm",
      pickup: "Available at the produce counter",
    },
  },
  {
    vendor: "Neighbourhood Water Shop",
    locality: "Nakuru CBD",
    description:
      "A local water supplier offering drinking water refills and packs of sealed bottles for households and small gatherings.",
    visit: {
      pickup: "Refills available at the shop",
    },
  },
  {
    vendor: "Town Appliances",
    locality: "Nakuru CBD",
    description:
      "A local appliance shop offering kitchen equipment for everyday use, including countertop blenders.",
  },
];
