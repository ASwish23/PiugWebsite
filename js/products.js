/**
 * Cuffy's of Cape Cod - Products Data
 * Educational Project PIUG 2024-2025
 * 
 * Sample product data for Cuffy's Boardwalk Shop
 * Based on actual product categories from cuffys.com
 */

const products = [
    {
        id: 1,
        name: "Cape Cod T-Shirt",
        category: "shirts",
        sizes: ["S", "M", "L", "XL", "XXL"],
        price: 24.99,
        image: "assets/images/T-Shirt.webp",
        inStock: true,
        description: "Classic Cape Cod tee in soft cotton blend with local design"
    },
    {
        id: 2,
        name: "Cuffy's Hoodie",
        category: "pants",
        sizes: ["S", "M", "L", "XL"],
        price: 49.99,
        image: "assets/images/hoodie.png",
        inStock: true,
        description: "Cozy fleece hoodie with Cuffy's logo - perfect for fall!"
    },
    {
        id: 3,
        name: "West Dennis Sweatshirt",
        category: "pants",
        sizes: ["S", "M", "L", "XL", "XXL"],
        price: 44.99,
        image: "assets/images/sweatshirt.webp",
        inStock: true,
        description: "Warm fleece sweatshirt featuring West Dennis design"
    },
    {
        id: 4,
        name: "Cape Cod Keychain",
        category: "outerwear",
        sizes: ["One Size"],
        price: 8.99,
        image: "assets/images/Keychain.jpeg",
        inStock: true,
        description: "Perfect souvenir keychain with Cape Cod charm"
    },
    {
        id: 5,
        name: "Beach Bag",
        category: "accessories",
        sizes: ["One Size"],
        price: 29.99,
        image: "assets/images/beach-bag.jpeg",
        inStock: true,
        description: "Spacious beach bag perfect for all your essentials"
    },
    {
        id: 6,
        name: "Resort Polo Shirt",
        category: "shirts",
        sizes: ["S", "M", "L", "XL"],
        price: 39.99,
        image: "assets/images/Resort-Polo-Shirt.jpeg",
        inStock: true,
        description: "Classic resort wear polo from our Beach Club collection"
    },
    {
        id: 7,
        name: "Cape Cod Magnet Set",
        category: "outerwear",
        sizes: ["One Size"],
        price: 12.99,
        image: "assets/images/magnet.jpeg",
        inStock: true,
        description: "Set of 3 decorative Cape Cod magnets"
    },
    {
        id: 8,
        name: "Tank Top",
        category: "shirts",
        sizes: ["S", "M", "L", "XL"],
        price: 22.99,
        image: "assets/images/Tank Top.webp",
        inStock: true,
        description: "Lightweight tank top perfect for summer days"
    },
    {
        id: 9,
        name: "Fall Fleece Jacket",
        category: "pants",
        sizes: ["M", "L", "XL"],
        price: 64.99,
        image: "assets/images/Fall-Fleece-Jacket.png",
        inStock: true,
        description: "NEW ARRIVAL! Cozy fleece jacket for crisp fall days"
    },
    {
        id: 10,
        name: "Baseball Cap",
        category: "accessories",
        sizes: ["One Size"],
        price: 19.99,
        image: "assets/images/baseball-cap.jpeg",
        inStock: true,
        description: "Adjustable baseball cap with embroidered logo"
    },
    {
        id: 11,
        name: "Long Sleeve Tee",
        category: "shirts",
        sizes: ["S", "M", "L", "XL", "XXL"],
        price: 32.99,
        image: "assets/images/Long-Sleeve-Tee.jpeg",
        inStock: true,
        description: "Comfortable long sleeve tee with coastal design"
    },
    {
        id: 12,
        name: "Souvenir Mug",
        category: "outerwear",
        sizes: ["One Size"],
        price: 14.99,
        image: "assets/images/mug.jpeg",
        inStock: true,
        description: "Ceramic mug with Cuffy's of Cape Cod design"
    }
];

// Make products available globally
window.CapeCod = window.CapeCod || {};
window.CapeCod.products = products;
