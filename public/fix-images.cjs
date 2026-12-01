
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "public");
const productsPath = path.join(publicDir, "products.json");
const htmlPath = path.join(publicDir, "index.html");
const kidsDir = path.join(publicDir, "images", "kids");

fs.mkdirSync(kidsDir, { recursive: true });

const products = JSON.parse(
  fs.readFileSync(productsPath, "utf8")
);

const imageUpdates = {
  "Kids Puffer Jacket": "puffer-jacket.jpg",
  "Kids Oxford Shirt": "oxford-shirt.jpg",
  "Kids Ribbed Sweater": "ribbed-sweater.jpg",
  "Kids Classic Hoodie": "classic-hoodie.jpg",
  "Kids Everyday Trousers": "everyday-trousers.jpg",
  "Kids Long Sleeve Top": "long-sleeve-top.jpg",
  "Kids Party Dress": "party-dress.jpg",
  "Kids Lounge Set": "lounge-set.jpg"
};

let updated = 0;
let missing = 0;

for (const product of products) {
  const filename = imageUpdates[product.name];

  if (!filename) continue;

  const imagePath = path.join(kidsDir, filename);

  if (!fs.existsSync(imagePath)) {
    console.log("MISSING:", filename);
    missing++;
    continue;
  }

  product.images = [
    "./images/kids/" + filename
  ];

  updated++;
  console.log("UPDATED:", product.name);
}

const html = fs.readFileSync(htmlPath, "utf8");

const pattern =
  /(<script\b[^>]*\bid=["']homepage-products["'][^>]*>)[\s\S]*?(<\/script>)/i;

if (!pattern.test(html)) {
  throw new Error("Embedded catalog not found.");
}

const updatedHtml = html.replace(
  pattern,
  (_, start, end) =>
    start +
    JSON.stringify(products).replace(/</g, "\\u003c") +
    end
);

fs.writeFileSync(
  productsPath,
  JSON.stringify(products, null, 2)
);

fs.writeFileSync(htmlPath, updatedHtml);

console.log("\n===== IMAGE REPORT =====");
console.log("Total products:", products.length);
console.log("Updated products:", updated);
console.log("Missing images:", missing);
