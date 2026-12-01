import type { Database } from "@/lib/supabase/database.types";

export const seedListings: Database["public"]["Tables"]["listings"]["Insert"][] =
  [
    {
      id: "00000000-0000-4000-8000-000000000001",
      title: "Vintage Film Camera",
      description:
        "A well-kept 35mm film camera with a sharp lens. Great for beginners and collectors.",
      price: 180,
      category: "Electronics",
      location: "Palo Alto, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000002",
      title: "Comfortable Reading Chair",
      description:
        "Soft, neutral-toned accent chair in good condition. From a smoke-free home.",
      price: 95,
      category: "Home Goods",
      location: "Mountain View, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000003",
      title: "Road Bike - Ready to Ride",
      description:
        "Lightweight road bike with recently tuned gears and brakes. Includes a bottle cage.",
      price: 320,
      category: "Sporting Goods",
      location: "Palo Alto, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000004",
      title: "Ceramic Table Lamp",
      description:
        "Minimal ceramic lamp with a linen shade. Works perfectly and gives off a warm glow.",
      price: 45,
      category: "Home Goods",
      location: "Redwood City, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000005",
      title: "Weekend Camping Tent",
      description:
        "Easy-to-pitch two-person tent, used on a few weekend trips and stored indoors.",
      price: 75,
      category: "Sporting Goods",
      location: "Menlo Park, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000006",
      title: "Everyday Leather Backpack",
      description:
        "Roomy everyday backpack with a padded laptop sleeve and adjustable straps.",
      price: 60,
      category: "Apparel",
      location: "Palo Alto, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000007",
      title: "Acoustic Guitar",
      description:
        "Full-size acoustic guitar with a clear, balanced sound. Includes a soft gig bag.",
      price: 140,
      category: "Musical Instruments",
      location: "Sunnyvale, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000008",
      title: "Wooden Coffee Table",
      description:
        "Solid wood coffee table with a simple finish. Some light wear, sturdy and useful.",
      price: 110,
      category: "Home Goods",
      location: "Los Altos, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000009",
      title: "2014 Compact Hatchback",
      description:
        "Reliable compact car with a clean interior, recent service, and a valid smog check.",
      price: 7400,
      category: "Vehicles",
      location: "Palo Alto, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000010",
      title: "Sunny One-Bedroom ADU",
      description:
        "Bright one-bedroom accessory dwelling unit with a private entrance and kitchenette.",
      price: 2400,
      category: "Property Rentals",
      location: "Mountain View, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000011",
      title: "Vintage Desk Fan",
      description:
        "A working retro-style desk fan in good condition. Local pickup near downtown.",
      price: 28,
      category: "Classifieds",
      location: "Redwood City, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000012",
      title: "Pair of Live Music Tickets",
      description:
        "Two seats together for an upcoming local show. Digital transfer after purchase.",
      price: 80,
      category: "Entertainment",
      location: "Mountain View, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000013",
      title: "Convertible Baby Stroller",
      description:
        "Lightweight stroller with a reclining seat, storage basket, and adjustable canopy.",
      price: 90,
      category: "Family",
      location: "Menlo Park, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000014",
      title: "Free Moving Boxes",
      description:
        "Clean, sturdy boxes available for local pickup. Listed at the minimum price supported by this demo.",
      price: 0.01,
      category: "Free Stuff",
      location: "Palo Alto, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000015",
      title: "Cedar Raised Garden Bed",
      description:
        "Ready-to-assemble cedar planter box, ideal for herbs and vegetables on a patio.",
      price: 60,
      category: "Garden & Outdoor",
      location: "Sunnyvale, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000016",
      title: "Watercolor Painting Starter Kit",
      description:
        "A compact set of watercolor paints, brushes, and paper for a relaxing creative hobby.",
      price: 25,
      category: "Hobbies",
      location: "Los Altos, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000017",
      title: "Cordless Drill and Driver Set",
      description:
        "Cordless drill with charger and a set of bits. Tested and ready for your next project.",
      price: 85,
      category: "Home Improvement",
      location: "Palo Alto, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1581147036324-c1c89c2c8a83?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000018",
      title: "Sunnyvale Two-Bedroom Townhome",
      description:
        "Well-maintained townhome with a private patio, updated kitchen, and two bedrooms.",
      price: 875000,
      category: "Home Sales",
      location: "Sunnyvale, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000019",
      title: "Adjustable Standing Desk",
      description:
        "Height-adjustable desk with a spacious top and cable management tray.",
      price: 210,
      category: "Office Supplies",
      location: "Redwood City, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000020",
      title: "Cat Tree and Scratching Post",
      description:
        "Multi-level cat tree with sisal scratching posts and a cozy top perch.",
      price: 40,
      category: "Pet Supplies",
      location: "Mountain View, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000021",
      title: "Wooden Building Block Set",
      description:
        "Colorful wooden blocks in a storage box, a fun open-ended set for young builders.",
      price: 18,
      category: "Toys & Games",
      location: "Los Altos, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=1200&q=85",
    },
    {
      id: "00000000-0000-4000-8000-000000000022",
      title: "Neighborhood Board Game Bundle",
      description:
        "A bundle of family-friendly board games, complete and ready for game night.",
      price: 30,
      category: "Buy and sell groups",
      location: "Palo Alto, CA",
      seller_email: "demo-seller@example.com",
      image_url:
        "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=1200&q=85",
    },
  ];
