import { execFileSync } from "node:child_process";
import path from "node:path";

const range = (prefix, count) =>
  Array.from(
    { length: count },
    (_, index) => `${prefix}${index + 1}.jpg`
  );

const groups = [
  // Exterior images

  {
    folder: "exteriors/new",
    category: "garden",
    captionKey: "villaGarden",
    files: range("garden", 3),
  },
  {
    folder: "exteriors/new",
    category: "walkingPaths",
    captionKey: "villaPath",
    files: [
      "gardengate.jpg",
      "gardengate2.jpg",
      "gardengate3.jpg",
    ],
  },
  {
    folder: "exteriors/new",
    category: "villaExterior",
    captionKey: "villaExterior",
    files: range("genel", 8),
  },
  {
    folder: "exteriors/new",
    category: "pool",
    captionKey: "outdoorPool",
    files: ["pool.jpg", "pool2.jpg"],
  },
  {
    folder: "exteriors/new",
    category: "poolOutdoor",
    captionKey: "poolGarden",
    files: range("poolgarden", 4),
  },
  {
    folder: "exteriors/new",
    category: "villaExterior",
    captionKey: "villaExterior",
    files: range("villa", 5),
  },

  // Interior images

  {
    folder: "interiors/new",
    category: "villaInterior",
    captionKey: "villaBathroom",
    files: range("bath", 7),
  },
  {
    folder: "interiors/new",
    category: "villaInterior",
    captionKey: "villaBedroom",
    files: range("doublebedroom", 11),
  },
  {
    folder: "interiors/new",
    category: "villaInterior",
    captionKey: "villaHallway",
    files: ["hallway.jpg"],
  },
  {
    folder: "interiors/new",
    category: "villaInterior",
    captionKey: "villaKitchen",
    files: range("kitchen", 7),
  },
  {
    folder: "interiors/new",
    category: "villaInterior",
    captionKey: "livingRoom",
    files: [
      "saloon1.jpg",
      "saloon2.jpg",
      "saloon3.jpg",
      "saloon4.jpg",
      "saloon6.jpg",
      "saloon7.jpg",
    ],
  },
  {
    folder: "interiors/new",
    category: "villaInterior",
    captionKey: "villaStairs",
    files: ["stairs.jpg", "stairs2.jpg"],
  },
  {
    folder: "interiors/new",
    category: "villaInterior",
    captionKey: "villaBedroom",
    files: range("twobedroom", 5),
  },
];

function getImageDimensions(filePath) {
  const output = execFileSync(
    "sips",
    ["-g", "pixelWidth", "-g", "pixelHeight", filePath],
    { encoding: "utf8" }
  );

  const width = Number(
    output.match(/pixelWidth:\s*(\d+)/)?.[1]
  );

  const height = Number(
    output.match(/pixelHeight:\s*(\d+)/)?.[1]
  );

  if (!width || !height) {
    throw new Error(`Invalid image dimensions: ${filePath}`);
  }

  return { width, height };
}

const lines = [];

for (const group of groups) {
  lines.push(`  // New ${group.category} images`);

  for (const fileName of group.files) {
    const filePath = path.join(
      process.cwd(),
      "public",
      "images",
      group.folder,
      fileName
    );

    const { width, height } = getImageDimensions(filePath);

    const id = `new-${group.folder.split("/")[0]}-${path.parse(fileName).name}`;

    lines.push(
      `  createPhoto(\n` +
      `    "${id}", "${group.category}", "${group.folder}",\n` +
      `    "${fileName}", ${width}, ${height}, "${group.captionKey}"\n` +
      `  ),`
    );
  }

  lines.push("");
}

console.log(lines.join("\n"));