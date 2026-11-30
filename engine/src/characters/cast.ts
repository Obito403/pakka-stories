import type { CharacterSpec } from "./Character";

export const RAVI: CharacterSpec = { skin: "#C68B59", skinS: "#A8703F", top: "tshirt", tc: "#2A9FD6", bottom: "pants", bc: "#2B4C7E", shoe: "#f0f0f0", hair: "short" };
export const MEENA: CharacterSpec = { skin: "#B97A4D", skinS: "#9A6237", top: "blouse", tc: "#B3122E", bottom: "saree", bc: "#E9A23B", bd: "#B3122E", pallu: true, hair: "bun", bindi: true, earring: true, chain: true };
export const THATHA: CharacterSpec = { skin: "#8D5A3B", skinS: "#6F4329", top: "shirt", tc: "#F4F1E8", long: true, bottom: "veshti", hair: "bald", mous: "#eeeeee", glasses: true, vibhuti: true, stick: true, towel: true, browC: "#ddd" };
export const KARTHIK: CharacterSpec = { skin: "#A86E45", skinS: "#8A5532", top: "shirt", tc: "#F4B6C2", bottom: "pants", bc: "#5F6670", shoe: "#2a1a10", hair: "side", mous: "#1a1a1a", idtag: true, bag: "laptop", pocket: true };
export const PRIYA: CharacterSpec = { skin: "#D19A6A", skinS: "#B07D50", top: "blouse", tc: "#F2C14E", bottom: "pavadai", bc: "#2E8B57", bd: "#B3122E", hair: "braids", bindi: true, earring: true, bag: "school" };

// Money story cast
export const MUTHU: CharacterSpec = { skin: "#B5784C", skinS: "#965F38", top: "shirt", tc: "#6FA8DC", bottom: "pants", bc: "#2F3A4A", shoe: "#2a1a10", hair: "side", idtag: true };
export const SELVAM: CharacterSpec = { skin: "#7E4F32", skinS: "#633C24", top: "shirt", tc: "#C8A96A", long: true, pocket: true, bottom: "pants", bc: "#8C7A55", shoe: "#3b2a1e", hair: "short", mous: "#1a1a1a" };
export const SELVAM_WIFE: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "blouse", tc: "#2E8B57", bottom: "saree", bc: "#7B2D8E", bd: "#F2C14E", pallu: true, hair: "bun", bindi: true, earring: true, chain: true };
export const FRIEND1: CharacterSpec = { ...RAVI, tc: "#E76F51" };
export const FRIEND2: CharacterSpec = { ...RAVI, tc: "#8E44AD", hair: "side", skin: "#A0663E", skinS: "#84502D" };

// Tea shop story cast
export const MURUGESAN: CharacterSpec = { skin: "#7A4A2E", skinS: "#5F3820", top: "banian", tc: "#F7F7F2", bottom: "veshti", hair: "greyShort", mous: "#2a2a2a", vibhuti: true, towel: true };
export const HELPER: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "tshirt", tc: "#F4A261", bottom: "pants", bc: "#3D5A80", shoe: "#5a3a22", hair: "short" };
export const CUSTOMER1: CharacterSpec = { skin: "#A86E45", skinS: "#8A5532", top: "shirt", tc: "#90BE6D", bottom: "pants", bc: "#4A4E69", shoe: "#2a1a10", hair: "side", mous: "#1a1a1a" };
export const CUSTOMER2: CharacterSpec = { skin: "#C68B59", skinS: "#A8703F", top: "tshirt", tc: "#577590", bottom: "pants", bc: "#2B2D42", shoe: "#f0f0f0", hair: "short" };
export const CUSTOMER3: CharacterSpec = { skin: "#B97A4D", skinS: "#9A6237", top: "blouse", tc: "#E63946", bottom: "saree", bc: "#2A9D8F", bd: "#E9C46A", pallu: true, hair: "bun", bindi: true, earring: true };

// Video 3 cast (tea shop business)
export const RAJA_OWNER: CharacterSpec = { skin: "#6E4228", skinS: "#55311C", top: "shirt", tc: "#E9D8A6", long: true, bottom: "veshti", hair: "bald", mous: "#d8d8d8", chain: true, browC: "#ccc" };
export const LANDLORD: CharacterSpec = { skin: "#B5784C", skinS: "#965F38", top: "shirt", tc: "#7B2D8E", pocket: true, bottom: "pants", bc: "#22223B", shoe: "#2a1a10", hair: "bald", glasses: true, mous: "#333", browC: "#555" };
export const AUTO_DRIVER: CharacterSpec = { skin: "#7E4F32", skinS: "#633C24", top: "shirt", tc: "#B08D57", pocket: true, bottom: "pants", bc: "#8C7A55", shoe: "#3b2a1e", hair: "side", mous: "#111" };
export const AUTO_FRIEND1: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "shirt", tc: "#A98B5D", bottom: "veshti", hair: "short", mous: "#222", towel: true };
export const AUTO_FRIEND2: CharacterSpec = { skin: "#B5784C", skinS: "#965F38", top: "shirt", tc: "#BC9A66", pocket: true, bottom: "pants", bc: "#5F4B32", shoe: "#2a1a10", hair: "greyShort" };
export const HELPER2: CharacterSpec = { skin: "#A0663E", skinS: "#84502D", top: "tshirt", tc: "#52B788", bottom: "pants", bc: "#6D597A", shoe: "#222", hair: "side" };
export const CLERK: CharacterSpec = { skin: "#D19A6A", skinS: "#B07D50", top: "blouse", tc: "#1E5AA8", bottom: "saree", bc: "#577590", bd: "#F2C14E", pallu: true, hair: "bun", bindi: true, glasses: true, earring: true };

// Idli maavu video cast
export const SELVI: CharacterSpec = { skin: "#8D5A3B", skinS: "#6F4329", top: "blouse", tc: "#2E8B57", bottom: "saree", bc: "#F4A261", bd: "#7B2D8E", pallu: true, hair: "bun", bindi: true, earring: true, chain: true };
export const BANU: CharacterSpec = { skin: "#C68B59", skinS: "#A8703F", top: "blouse", tc: "#1E5AA8", bottom: "saree", bc: "#E76F8A", bd: "#F2C14E", pallu: true, hair: "braids", bindi: true, earring: true };
export const RAJA_AUTO: CharacterSpec = { skin: "#6E4228", skinS: "#55311C", top: "shirt", tc: "#A98B5D", pocket: true, bottom: "pants", bc: "#5F4B32", shoe: "#3b2a1e", hair: "short", mous: "#111", towel: true };
export const KANNAN: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "shirt", tc: "#F4F1E8", long: true, pocket: true, bottom: "veshti", hair: "side", mous: "#1a1a1a", glasses: true, chain: true };
export const KAVITHA: CharacterSpec = { skin: "#B97A4D", skinS: "#9A6237", top: "shirt", tc: "#5E60CE", bottom: "pants", bc: "#2B2D42", shoe: "#2a1a10", hair: "bun", bindi: true, earring: true, idtag: true, bag: "laptop" };
export const PONNI: CharacterSpec = { skin: "#A0663E", skinS: "#84502D", top: "blouse", tc: "#E63946", bottom: "pavadai", bc: "#F2C14E", bd: "#2A9D8F", hair: "braids", bindi: true };
export const KID_BOY: CharacterSpec = { skin: "#8D5A3B", skinS: "#6F4329", top: "tshirt", tc: "#E76F51", bottom: "pants", bc: "#264653", shoe: "#f0f0f0", hair: "short", bag: "school" };
export const WORKER1: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "tshirt", tc: "#F2C14E", bottom: "pants", bc: "#3D405B", shoe: "#222", hair: "short", mous: "#1a1a1a" };
export const WORKER2: CharacterSpec = { skin: "#B5784C", skinS: "#965F38", top: "tshirt", tc: "#81B29A", bottom: "pants", bc: "#5F4B32", shoe: "#222", hair: "side" };

// Health video (healthy ageing): Sundaram (60, Madurai), his wife Kamala, son Karthik (KARTHIK), daughter-in-law Divya,
// Tanaka-san (70, Japan), Dr. Anitha, physiotherapist Arun and two neighbours on the walking track.
export const SUNDARAM: CharacterSpec = { skin: "#8D5A3B", skinS: "#6F4329", top: "shirt", tc: "#7FA7C9", long: true, pocket: true, bottom: "veshti", hair: "greyShort", mous: "#cfcfcf", browC: "#bdbdbd" };
export const KAMALA: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "blouse", tc: "#7B2D8E", bottom: "saree", bc: "#2E8B57", bd: "#E9A23B", pallu: true, hair: "bun", hairC: "#8f8f8f", bindi: true, earring: true, chain: true, browC: "#888" };
export const DIVYA: CharacterSpec = { skin: "#B97A4D", skinS: "#9A6237", top: "blouse", tc: "#F28482", bottom: "saree", bc: "#84A59D", bd: "#F6BD60", pallu: true, hair: "braids", bindi: true, earring: true };
export const TANAKA: CharacterSpec = { skin: "#EBC9A4", skinS: "#D4AD84", top: "tshirt", tc: "#3A6EA5", bottom: "pants", bc: "#2E3440", shoe: "#F4F4F4", hair: "greyShort", glasses: true, browC: "#aaa" };
export const DOCTOR: CharacterSpec = { skin: "#B5784C", skinS: "#965F38", top: "shirt", tc: "#F7F7F2", long: true, pocket: true, bottom: "pants", bc: "#3D5A80", shoe: "#2a1a10", hair: "bun", glasses: true, earring: true, steth: true, idtag: true };
export const TRAINER: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "tshirt", tc: "#2A9D8F", bottom: "pants", bc: "#264653", shoe: "#f0f0f0", hair: "short", idtag: true };
export const NEIGHBOUR_M: CharacterSpec = { skin: "#7E4F32", skinS: "#633C24", top: "tshirt", tc: "#F4A261", bottom: "pants", bc: "#5F6670", shoe: "#f0f0f0", hair: "greyShort", mous: "#ddd" };
export const NEIGHBOUR_F: CharacterSpec = { skin: "#A86E45", skinS: "#8A5532", top: "blouse", tc: "#E76F51", bottom: "saree", bc: "#577590", bd: "#F2C14E", pallu: true, hair: "bun", hairC: "#9a9a9a", bindi: true };
export const JP_ELDER: CharacterSpec = { skin: "#E6C29C", skinS: "#CFA67C", top: "shirt", tc: "#8A9A5B", long: true, bottom: "pants", bc: "#4A4E57", shoe: "#3b2a1e", hair: "bald", glasses: true, stick: true, browC: "#ccc" };

// Samantha business video (2026-11-18). Real people are drawn as plain Style 1 characters with no likeness; illustrative
// examples (tea shop, a shop's month, tailor Karthik) use invented characters, as the narration says.
export const SAM: CharacterSpec = { skin: "#D9A57A", skinS: "#BE8A5F", top: "shirt", tc: "#F2EDE4", long: true, bottom: "pants", bc: "#2B3A55", shoe: "#2a1a10", hair: "bun", earring: true };
export const ANKITA: CharacterSpec = { skin: "#E0B48C", skinS: "#C79A72", top: "shirt", tc: "#FFFFFF", long: true, pocket: true, bottom: "pants", bc: "#6D597A", shoe: "#2a1a10", hair: "braids", glasses: true, earring: true };
export const HARSHITA: CharacterSpec = { skin: "#C68B59", skinS: "#A8703F", top: "tshirt", tc: "#E76F51", bottom: "pants", bc: "#264653", shoe: "#f0f0f0", hair: "bun", earring: true };
export const PRAVISHTA: CharacterSpec = { skin: "#B5784C", skinS: "#965F38", top: "shirt", tc: "#577590", bottom: "pants", bc: "#2B2D42", shoe: "#2a1a10", hair: "side", glasses: true, bag: "laptop" };
export const INVESTOR: CharacterSpec = { skin: "#C9956B", skinS: "#AD7B52", top: "shirt", tc: "#1D3557", long: true, bottom: "pants", bc: "#1D3557", shoe: "#111", hair: "side", glasses: true, mous: "#333" };
export const TEA_WORKER: CharacterSpec = { skin: "#8D5A3B", skinS: "#6F4329", top: "banian", tc: "#F7F7F2", bottom: "veshti", hair: "short", mous: "#1a1a1a", towel: true };
export const TEA_OWNER: CharacterSpec = { skin: "#7E4F32", skinS: "#633C24", top: "shirt", tc: "#E9D8A6", long: true, pocket: true, bottom: "veshti", hair: "greyShort", mous: "#ccc", chain: true };
export const TAILOR: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "shirt", tc: "#F4A261", pocket: true, bottom: "pants", bc: "#3D405B", shoe: "#2a1a10", hair: "side", mous: "#1a1a1a" };
export const SHOPKEEPER: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "shirt", tc: "#F4F1E8", long: true, pocket: true, bottom: "veshti", hair: "side", mous: "#1a1a1a", glasses: true };

// Coconut-shell investigation (2026-11-19): five people in the shell chain (all illustrative), the viewer, a Kerala shopkeeper.
export const COLLECTOR: CharacterSpec = { skin: "#7E4F32", skinS: "#633C24", top: "tshirt", tc: "#E9A23B", bottom: "veshti", hair: "short", mous: "#1a1a1a", towel: true };
export const CRAFT_MAKER: CharacterSpec = { skin: "#B5784C", skinS: "#965F38", top: "blouse", tc: "#E9C46A", bottom: "saree", bc: "#F5F0E6", bd: "#D6AE62", pallu: true, hair: "braids", bindi: true, earring: true, chain: true };
export const MILLER: CharacterSpec = { skin: "#9C6643", skinS: "#7F4F31", top: "shirt", tc: "#8FA3B1", pocket: true, bottom: "pants", bc: "#3D405B", shoe: "#2a1a10", hair: "side", mous: "#1a1a1a" };
export const KILN_MAN: CharacterSpec = { skin: "#6E4228", skinS: "#55311C", top: "banian", tc: "#D9D4C7", bottom: "veshti", hair: "greyShort", mous: "#ddd", towel: true };
export const CARBON_MGR: CharacterSpec = { skin: "#B97A4D", skinS: "#9A6237", top: "shirt", tc: "#F2EDE4", long: true, pocket: true, bottom: "pants", bc: "#2B3A55", shoe: "#111", hair: "side", glasses: true, idtag: true };

// UPI outage explainer (2026-11-30): Vijay, a young office-goer in a navy-checked shirt with a laptop bag (new design).
export const VIJAY: CharacterSpec = { skin: "#A0663E", skinS: "#84502D", top: "shirt", tc: "#3D7DCA", long: true, pocket: true, bottom: "pants", bc: "#3B3B3B", shoe: "#2a1a10", hair: "side", mous: "#1a1a1a", idtag: true, bag: "laptop", glasses: true };
