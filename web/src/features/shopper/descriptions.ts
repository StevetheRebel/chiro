type ProductDescriptionContent = {
  overview: readonly string[];
  highlights: readonly string[];
  details: readonly { label: string; value: string }[];
};

export const sampleDescriptions: Readonly<
  Record<string, ProductDescriptionContent>
> = {
  "seasonal-fruit-basket": {
    overview: [
      "A mixed basket of seasonal fruit from Market Greens, put together for everyday snacking, lunchboxes or sharing at home. The assortment can change as different fruit comes into season.",
    ],
    highlights: [
      "Sold as one mixed basket.",
      "Suitable for fruit bowls, smoothies or snacks.",
      "The photo shows an example of the assortment.",
    ],
    details: [
      { label: "Contents", value: "Mixed seasonal fruit" },
      {
        label: "Storage",
        value:
          "Store uncut fruit according to ripeness. Refrigerate cut fruit.",
      },
    ],
  },
  "loose-rice": {
    overview: [
      "White rice sold loose from the bulk bin. Choose a 500 g, 1 kg, 2 kg or 3 kg portion, then use Quantity to buy more than one portion of that size.",
      "Use it as a side for stews and beans, in pilau, or to prepare several meals at once. A smaller portion works well when you are trying the rice for the first time.",
    ],
    highlights: [
      "Weighed in the size you select.",
      "Two 500 g portions give you 1 kg in total.",
      "The price and subtotal update when you change size or quantity.",
    ],
    details: [
      { label: "Product type", value: "Loose white rice" },
      { label: "Available sizes", value: "500 g, 1 kg, 2 kg and 3 kg" },
      { label: "Storage", value: "Keep dry in an airtight container." },
    ],
  },
  "packed-rice": {
    overview: [
      "White rice sold in sealed bags for everyday cooking. Choose a 500 g bag for a smaller household or a larger bag if you cook rice regularly.",
      "The size selector shows the available bag options. Quantity counts bags, so choosing a 1 kg bag and setting quantity to two gives you two separate bags.",
    ],
    highlights: [
      "Available in 500 g, 1 kg and 2 kg bag sizes, subject to stock.",
      "Each size has its own price and availability.",
      "Suitable for stews, beans and pilau.",
    ],
    details: [
      { label: "Product type", value: "White rice" },
      { label: "Packaging", value: "Sealed bag" },
      {
        label: "Storage",
        value: "Keep in a cool, dry cupboard. Close securely after opening.",
      },
    ],
  },
  "drinking-water-by-the-litre": {
    overview: [
      "Drinking water sold as a refill. Pick the volume that fits your container, then use Quantity to order multiple refills of that size.",
    ],
    highlights: [
      "Refill sizes range from 500 mL to 3 L.",
      "Two 1 L refills give you 2 L in total.",
    ],
    details: [
      { label: "Product type", value: "Drinking water refill" },
      { label: "Refill sizes", value: "500 mL, 1 L, 2 L and 3 L" },
    ],
  },
  "bottled-water-multipack": {
    overview: [
      "Sealed drinking water sold in multipacks for home, meetings or gatherings. Each size label tells you how many bottles come in the pack and how much water each bottle holds.",
    ],
    highlights: [
      "Choose six 500 mL bottles, twelve 500 mL bottles or six 1 L bottles, subject to stock.",
      "Quantity counts packs. Two packs of six bottles give you twelve bottles.",
    ],
    details: [
      { label: "Product type", value: "Bottled drinking water" },
      { label: "Packaging", value: "Sealed bottles, sold in packs" },
      {
        label: "Storage",
        value: "Store in a cool place away from direct sunlight.",
      },
    ],
  },
  "countertop-blender": {
    overview: [
      "A countertop blender for making smoothies, sauces and other blended recipes at home. The clear main jar lets you see your ingredients as they blend, while the second jar is convenient for smaller batches.",
      "Use the dial on the motor base to change speed. The product gallery has close-up views of the jars, controls and base, plus a short video preview.",
    ],
    highlights: [
      "Clear main jar with a handle and lid.",
      "Includes a second jar for smaller quantities.",
      "Front-facing dial keeps speed controls within reach.",
    ],
    details: [
      { label: "Appliance type", value: "Countertop blender" },
      { label: "In the box", value: "Motor base and two blending jars" },
      { label: "Controls", value: "Front speed dial and buttons" },
    ],
  },
};
