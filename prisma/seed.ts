import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./prisma/dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.review.deleteMany();
  await prisma.marketVendor.deleteMany();
  await prisma.marketHour.deleteMany();
  await prisma.vendor.deleteMany();
  await prisma.market.deleteMany();
  await prisma.user.deleteMany();

  // Create demo users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: "Sarah Chen",
        email: "sarah@example.com",
        passwordHash: await bcrypt.hash("password123", 12),
      },
    }),
    prisma.user.create({
      data: {
        name: "Marcus Rivera",
        email: "marcus@example.com",
        passwordHash: await bcrypt.hash("password123", 12),
      },
    }),
    prisma.user.create({
      data: {
        name: "Emily Thornton",
        email: "emily@example.com",
        passwordHash: await bcrypt.hash("password123", 12),
      },
    }),
    prisma.user.create({
      data: {
        name: "David Nakamura",
        email: "david@example.com",
        passwordHash: await bcrypt.hash("password123", 12),
      },
    }),
    prisma.user.create({
      data: {
        name: "Olivia Mendez",
        email: "olivia@example.com",
        passwordHash: await bcrypt.hash("password123", 12),
      },
    }),
  ]);

  // Create vendors
  const vendors = await Promise.all([
    prisma.vendor.create({
      data: {
        name: "Star Route Farms",
        slug: "star-route-farms",
        description:
          "One of California's oldest organic farms, growing beautiful greens, herbs, and edible flowers in Bolinas since 1974.",
        category: "Produce",
        website: "https://www.starroutefarms.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Marin Roots Farm",
        slug: "marin-roots-farm",
        description:
          "Small family farm in Nicasio specializing in heirloom tomatoes, seasonal vegetables, and culinary herbs.",
        category: "Produce",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Fresh Run Farm",
        slug: "fresh-run-farm",
        description:
          "Bolinas-based organic farm known for exceptional salad greens, root vegetables, and seasonal fruit.",
        category: "Produce",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Green Gulch Farm",
        slug: "green-gulch-farm",
        description:
          "Zen Center's organic farm in Muir Beach growing Japanese vegetables, salad greens, and herbs with mindful cultivation practices.",
        category: "Produce",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Brickmaiden Breads",
        slug: "brickmaiden-breads",
        description:
          "Artisan bakery in Point Reyes Station crafting wood-fired sourdough, pastries, and seasonal baked goods.",
        category: "Baked Goods",
        website: "https://www.brickmaidenbreads.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Bovine Bakery",
        slug: "bovine-bakery",
        description:
          "Beloved Point Reyes bakery famous for their morning buns, bear claws, and hearty scones.",
        category: "Baked Goods",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Tomales Farmstead Creamery",
        slug: "tomales-farmstead-creamery",
        description:
          "Small-batch artisan cheeses made from organic Jersey cow milk in the Tomales countryside.",
        category: "Dairy",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Point Reyes Farmstead Cheese",
        slug: "point-reyes-farmstead-cheese",
        description:
          "Iconic Marin creamery producing Original Blue, Toma, and Bay Blue from their own dairy herd.",
        category: "Dairy",
        website: "https://www.pointreyescheese.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Cowgirl Creamery",
        slug: "cowgirl-creamery",
        description:
          "Award-winning artisan cheese maker in Point Reyes known for Mt. Tam, Red Hawk, and seasonal releases.",
        category: "Dairy",
        website: "https://www.cowgirlcreamery.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Stemple Creek Ranch",
        slug: "stemple-creek-ranch",
        description:
          "Regenerative grass-fed beef and lamb ranch in Tomales, committed to sustainable land stewardship.",
        category: "Meat",
        website: "https://www.stemplecreek.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Marin Sun Farms",
        slug: "marin-sun-farms",
        description:
          "Pasture-raised chicken, beef, pork, and eggs from local Marin and Sonoma ranches.",
        category: "Meat",
        website: "https://www.marinsunfarms.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Hog Island Oyster Co.",
        slug: "hog-island-oyster-co",
        description:
          "Sustainably farmed oysters and clams from Tomales Bay, a Marin County treasure since 1983.",
        category: "Seafood",
        website: "https://www.hogislandoysters.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Pacific Catch Fishmonger",
        slug: "pacific-catch-fishmonger",
        description:
          "Fresh, sustainably caught local fish and seafood direct from Bodega Bay and Half Moon Bay boats.",
        category: "Seafood",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Wildflower Ranch",
        slug: "wildflower-ranch",
        description:
          "Seasonal bouquets and arrangements featuring locally grown flowers, native plants, and foraged greens.",
        category: "Flowers",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Petaluma Petals",
        slug: "petaluma-petals",
        description:
          "Vibrant cut flower farm specializing in dahlias, sunflowers, ranunculus, and garden roses.",
        category: "Flowers",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Three Twins Ice Cream",
        slug: "three-twins-ice-cream",
        description:
          "Organic ice cream made in small batches with Straus Family Creamery milk and unique seasonal flavors.",
        category: "Prepared Foods",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Kitchenette SF",
        slug: "kitchenette-sf",
        description:
          "Fresh tamales, empanadas, and seasonal Latin-inspired prepared foods made with local ingredients.",
        category: "Prepared Foods",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Spirit Works Distillery",
        slug: "spirit-works-distillery",
        description:
          "Small-batch gin, vodka, and whiskey crafted with California grain and botanicals.",
        category: "Beverages",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Equator Coffees",
        slug: "equator-coffees",
        description:
          "Award-winning specialty coffee roaster based in San Rafael, committed to direct trade and sustainability.",
        category: "Beverages",
        website: "https://www.equatorcoffees.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Marin Kombucha",
        slug: "marin-kombucha",
        description:
          "Locally brewed raw kombucha in creative flavors like lavender-lemon, ginger-turmeric, and seasonal berry.",
        category: "Beverages",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Marshall Farm Honey",
        slug: "marshall-farm-honey",
        description:
          "Single-origin raw honey from hives across Marin and Sonoma, with seasonal varietal offerings.",
        category: "Specialty",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "McEvoy Ranch",
        slug: "mcevoy-ranch",
        description:
          "Estate-grown organic olive oil, vinegars, and preserved foods from their ranch in Petaluma.",
        category: "Specialty",
        website: "https://www.mcevoyranch.com",
      },
    }),
    prisma.vendor.create({
      data: {
        name: "Marin Jam Kitchen",
        slug: "marin-jam-kitchen",
        description:
          "Small-batch preserves and jams made with seasonal Marin and Sonoma fruit. No pectin, just fruit and sugar.",
        category: "Specialty",
      },
    }),
  ]);

  // Helper to find vendor by name
  const v = (name: string) => vendors.find((vendor) => vendor.name === name)!;

  // Create markets
  const markets = await Promise.all([
    prisma.market.create({
      data: {
        name: "San Rafael Thursday Evening Market",
        slug: "san-rafael-thursday-evening",
        description:
          "The beloved Thursday evening market in downtown San Rafael is a Marin institution. Stroll along Fourth Street as the sun sets, sampling fresh produce, artisan foods, and live music. This year-round market transforms downtown into a vibrant community gathering with over 100 vendors, street performers, and a festive atmosphere that captures the best of Marin living.",
        address: "4th Street, Downtown San Rafael, CA 94901",
        city: "San Rafael",
        latitude: 37.9735,
        longitude: -122.5311,
        website: "https://www.marinmarkets.org",
        season: "Year-round",
        hours: {
          create: [{ dayOfWeek: 4, openTime: "18:00", closeTime: "21:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Star Route Farms").id },
            { vendorId: v("Marin Roots Farm").id },
            { vendorId: v("Brickmaiden Breads").id },
            { vendorId: v("Point Reyes Farmstead Cheese").id },
            { vendorId: v("Cowgirl Creamery").id },
            { vendorId: v("Stemple Creek Ranch").id },
            { vendorId: v("Marin Sun Farms").id },
            { vendorId: v("Hog Island Oyster Co.").id },
            { vendorId: v("Wildflower Ranch").id },
            { vendorId: v("Three Twins Ice Cream").id },
            { vendorId: v("Equator Coffees").id },
            { vendorId: v("Marshall Farm Honey").id },
            { vendorId: v("McEvoy Ranch").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "San Rafael Sunday Civic Center Market",
        slug: "san-rafael-sunday-civic-center",
        description:
          "Set against the stunning backdrop of Frank Lloyd Wright's Marin County Civic Center, the Sunday market is the crown jewel of Marin farmers' markets. With sweeping views of the hills and an enormous selection of certified organic produce, artisan cheese, fresh-baked bread, and prepared foods, this is where Marin comes to celebrate the weekend.",
        address: "Marin County Civic Center, 3501 Civic Center Dr, San Rafael, CA 94903",
        city: "San Rafael",
        latitude: 38.0022,
        longitude: -122.5322,
        website: "https://www.marinmarkets.org",
        season: "Year-round",
        hours: {
          create: [{ dayOfWeek: 0, openTime: "08:00", closeTime: "13:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Star Route Farms").id },
            { vendorId: v("Fresh Run Farm").id },
            { vendorId: v("Green Gulch Farm").id },
            { vendorId: v("Bovine Bakery").id },
            { vendorId: v("Brickmaiden Breads").id },
            { vendorId: v("Tomales Farmstead Creamery").id },
            { vendorId: v("Point Reyes Farmstead Cheese").id },
            { vendorId: v("Cowgirl Creamery").id },
            { vendorId: v("Stemple Creek Ranch").id },
            { vendorId: v("Hog Island Oyster Co.").id },
            { vendorId: v("Pacific Catch Fishmonger").id },
            { vendorId: v("Wildflower Ranch").id },
            { vendorId: v("Petaluma Petals").id },
            { vendorId: v("Kitchenette SF").id },
            { vendorId: v("Equator Coffees").id },
            { vendorId: v("Marin Kombucha").id },
            { vendorId: v("Marshall Farm Honey").id },
            { vendorId: v("McEvoy Ranch").id },
            { vendorId: v("Marin Jam Kitchen").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "Mill Valley Farmers' Market",
        slug: "mill-valley-farmers-market",
        description:
          "Nestled at the foot of Mount Tamalpais, the Mill Valley market captures the quintessential Marin vibe. Pick up freshly baked pastries and a local coffee, then browse organic produce from nearby farms while the kids enjoy live music. The intimate setting on Sweetwater makes this a neighborhood favorite.",
        address: "Sweetwater Music Hall Parking Lot, 19 Corte Madera Ave, Mill Valley, CA 94941",
        city: "Mill Valley",
        latitude: 37.9058,
        longitude: -122.5450,
        season: "May - November",
        hours: {
          create: [{ dayOfWeek: 5, openTime: "08:00", closeTime: "13:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Star Route Farms").id },
            { vendorId: v("Marin Roots Farm").id },
            { vendorId: v("Bovine Bakery").id },
            { vendorId: v("Cowgirl Creamery").id },
            { vendorId: v("Marin Sun Farms").id },
            { vendorId: v("Wildflower Ranch").id },
            { vendorId: v("Three Twins Ice Cream").id },
            { vendorId: v("Equator Coffees").id },
            { vendorId: v("Marin Kombucha").id },
            { vendorId: v("Marshall Farm Honey").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "Corte Madera Farmers' Market",
        slug: "corte-madera-farmers-market",
        description:
          "A charming midweek market at the Town Center, perfect for stocking up on fresh produce and grabbing a quick artisan lunch. The Corte Madera market features a curated selection of local farms and food artisans in a convenient, family-friendly setting.",
        address: "Corte Madera Town Center, 100 Corte Madera Town Center, Corte Madera, CA 94925",
        city: "Corte Madera",
        latitude: 37.9254,
        longitude: -122.5275,
        season: "April - October",
        hours: {
          create: [{ dayOfWeek: 3, openTime: "12:00", closeTime: "17:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Fresh Run Farm").id },
            { vendorId: v("Green Gulch Farm").id },
            { vendorId: v("Brickmaiden Breads").id },
            { vendorId: v("Tomales Farmstead Creamery").id },
            { vendorId: v("Petaluma Petals").id },
            { vendorId: v("Kitchenette SF").id },
            { vendorId: v("Marin Jam Kitchen").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "Novato Farmers' Market",
        slug: "novato-farmers-market",
        description:
          "North Marin's favorite market brings the farm-to-table spirit to Old Town Novato. This family-friendly market features a great selection of organic produce, grass-fed meats, and artisan foods, all set along the charming streets of historic downtown Novato.",
        address: "Old Town Novato, Grant Ave, Novato, CA 94945",
        city: "Novato",
        latitude: 38.1074,
        longitude: -122.5697,
        season: "May - September",
        hours: {
          create: [{ dayOfWeek: 2, openTime: "16:00", closeTime: "20:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Marin Roots Farm").id },
            { vendorId: v("Fresh Run Farm").id },
            { vendorId: v("Bovine Bakery").id },
            { vendorId: v("Stemple Creek Ranch").id },
            { vendorId: v("Marin Sun Farms").id },
            { vendorId: v("Petaluma Petals").id },
            { vendorId: v("Spirit Works Distillery").id },
            { vendorId: v("McEvoy Ranch").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "Fairfax Farmers' Market",
        slug: "fairfax-farmers-market",
        description:
          "The Fairfax market embodies the free-spirited, creative energy of this eclectic town. Browse organic produce, sample artisan cheeses, and enjoy the bohemian atmosphere that makes Fairfax one of Marin's most unique communities. Live music and community vibes abound.",
        address: "Fairfax Pavilion, 142 Bolinas Rd, Fairfax, CA 94930",
        city: "Fairfax",
        latitude: 37.9871,
        longitude: -122.5889,
        season: "May - October",
        hours: {
          create: [{ dayOfWeek: 3, openTime: "16:00", closeTime: "20:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Star Route Farms").id },
            { vendorId: v("Green Gulch Farm").id },
            { vendorId: v("Brickmaiden Breads").id },
            { vendorId: v("Tomales Farmstead Creamery").id },
            { vendorId: v("Wildflower Ranch").id },
            { vendorId: v("Marin Kombucha").id },
            { vendorId: v("Marshall Farm Honey").id },
            { vendorId: v("Marin Jam Kitchen").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "Sausalito Farmers' Market",
        slug: "sausalito-farmers-market",
        description:
          "With stunning views of the San Francisco skyline and Richardson Bay, the Sausalito market pairs world-class scenery with world-class local food. Grab fresh oysters and a glass of local wine while watching sailboats glide by at this waterfront gem.",
        address: "Dunphy Park, Bridgeway & Napa St, Sausalito, CA 94965",
        city: "Sausalito",
        latitude: 37.8591,
        longitude: -122.4852,
        season: "April - November",
        hours: {
          create: [{ dayOfWeek: 5, openTime: "14:00", closeTime: "18:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Star Route Farms").id },
            { vendorId: v("Marin Roots Farm").id },
            { vendorId: v("Brickmaiden Breads").id },
            { vendorId: v("Cowgirl Creamery").id },
            { vendorId: v("Hog Island Oyster Co.").id },
            { vendorId: v("Pacific Catch Fishmonger").id },
            { vendorId: v("Wildflower Ranch").id },
            { vendorId: v("Equator Coffees").id },
            { vendorId: v("McEvoy Ranch").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "Point Reyes Farmers' Market",
        slug: "point-reyes-farmers-market",
        description:
          "At the heart of West Marin's agricultural community, the Point Reyes market at Toby's Feed Barn is a celebration of truly local food. Meet the farmers who grow your food, taste cheese made just miles away, and soak in the pastoral beauty of Point Reyes Station.",
        address: "Toby's Feed Barn, 11250 Hwy 1, Point Reyes Station, CA 94956",
        city: "Point Reyes Station",
        latitude: 38.0699,
        longitude: -122.8041,
        season: "June - October",
        hours: {
          create: [{ dayOfWeek: 6, openTime: "09:00", closeTime: "13:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Star Route Farms").id },
            { vendorId: v("Fresh Run Farm").id },
            { vendorId: v("Brickmaiden Breads").id },
            { vendorId: v("Bovine Bakery").id },
            { vendorId: v("Point Reyes Farmstead Cheese").id },
            { vendorId: v("Cowgirl Creamery").id },
            { vendorId: v("Stemple Creek Ranch").id },
            { vendorId: v("Hog Island Oyster Co.").id },
            { vendorId: v("Marshall Farm Honey").id },
            { vendorId: v("Marin Jam Kitchen").id },
          ],
        },
      },
    }),
    prisma.market.create({
      data: {
        name: "Tiburon Farmers' Market",
        slug: "tiburon-farmers-market",
        description:
          "Perched on the waterfront at Shoreline Park with panoramic views of Angel Island and San Francisco, the Tiburon market is a Sunday morning destination. Premium produce, exceptional baked goods, and artisan prepared foods in one of Marin's most scenic settings.",
        address: "Shoreline Park, Tiburon Blvd, Tiburon, CA 94920",
        city: "Tiburon",
        latitude: 37.8735,
        longitude: -122.4567,
        season: "April - October",
        hours: {
          create: [{ dayOfWeek: 0, openTime: "09:00", closeTime: "14:00" }],
        },
        vendors: {
          create: [
            { vendorId: v("Star Route Farms").id },
            { vendorId: v("Green Gulch Farm").id },
            { vendorId: v("Brickmaiden Breads").id },
            { vendorId: v("Cowgirl Creamery").id },
            { vendorId: v("Marin Sun Farms").id },
            { vendorId: v("Pacific Catch Fishmonger").id },
            { vendorId: v("Petaluma Petals").id },
            { vendorId: v("Three Twins Ice Cream").id },
            { vendorId: v("Equator Coffees").id },
          ],
        },
      },
    }),
  ]);

  // Helper to find market by slug
  const m = (slug: string) => markets.find((market) => market.slug === slug)!;

  // Create reviews
  const reviewsData = [
    // San Rafael Thursday
    {
      rating: 5,
      title: "Best evening market in the Bay Area!",
      body: "We go every Thursday when the weather is nice. The atmosphere on 4th Street is magical - live music, amazing food, and the friendliest vendors. Star Route Farms has the best arugula I've ever tasted.",
      userId: users[0].id,
      marketId: m("san-rafael-thursday-evening").id,
    },
    {
      rating: 4,
      title: "Great vibes, can get crowded",
      body: "Love this market! The selection is incredible and the street food is top notch. Only downside is parking can be tricky during peak hours. Get there early!",
      userId: users[1].id,
      marketId: m("san-rafael-thursday-evening").id,
    },
    {
      rating: 5,
      title: "A Marin tradition",
      body: "We've been coming here for 10 years. It's the heart of our weekly routine. The Hog Island oysters and Brickmaiden bread are non-negotiable purchases.",
      userId: users[2].id,
      marketId: m("san-rafael-thursday-evening").id,
    },
    {
      rating: 4,
      title: "Family-friendly fun",
      body: "My kids love running around while we shop. Great produce selection and the prepared food vendors make it easy to grab dinner. Wish it ran a bit later in summer.",
      userId: users[3].id,
      marketId: m("san-rafael-thursday-evening").id,
    },

    // San Rafael Sunday Civic Center
    {
      rating: 5,
      title: "The crown jewel of Marin markets",
      body: "Nothing beats Sunday morning at the Civic Center. The Frank Lloyd Wright building as backdrop, the morning fog burning off, incredible organic produce from every direction. This is peak Marin.",
      userId: users[0].id,
      marketId: m("san-rafael-sunday-civic-center").id,
    },
    {
      rating: 5,
      title: "Absolutely enormous selection",
      body: "I've been to farmers markets all over California and this is one of the biggest and best. Plan to spend at least 2 hours browsing. The cheese selection alone is worth the trip.",
      userId: users[1].id,
      marketId: m("san-rafael-sunday-civic-center").id,
    },
    {
      rating: 4,
      title: "Sunday ritual",
      body: "Our family comes every Sunday rain or shine. The Cowgirl Creamery stand is always our first stop. Beautiful setting with plenty of parking at the Civic Center.",
      userId: users[3].id,
      marketId: m("san-rafael-sunday-civic-center").id,
    },
    {
      rating: 5,
      title: "Can't imagine Sunday without it",
      body: "The variety here is unmatched. Fresh flowers, organic produce, artisan cheese, local meat, fresh seafood - you can do all your weekly shopping and have a wonderful morning out.",
      userId: users[4].id,
      marketId: m("san-rafael-sunday-civic-center").id,
    },

    // Mill Valley
    {
      rating: 5,
      title: "Cozy and charming",
      body: "Mill Valley's market is smaller but that's part of the charm. You really get to know the vendors. The Equator Coffees stand is the perfect way to start. Love the Mt. Tam views!",
      userId: users[2].id,
      marketId: m("mill-valley-farmers-market").id,
    },
    {
      rating: 4,
      title: "Perfect neighborhood market",
      body: "Not as overwhelming as the Sunday Civic Center market but has everything you need. Great produce, excellent baked goods, and a really friendly community feel.",
      userId: users[0].id,
      marketId: m("mill-valley-farmers-market").id,
    },
    {
      rating: 4,
      title: "Delightful Friday morning",
      body: "We bike here from our house and it's the perfect Friday morning outing. Small but mighty - every vendor is carefully selected and the quality shows.",
      userId: users[4].id,
      marketId: m("mill-valley-farmers-market").id,
    },

    // Corte Madera
    {
      rating: 4,
      title: "Convenient midweek option",
      body: "So nice to have a Wednesday market! Perfect for picking up fresh produce and bread for the rest of the week. The Kitchenette tamales are incredible.",
      userId: users[1].id,
      marketId: m("corte-madera-farmers-market").id,
    },
    {
      rating: 3,
      title: "Small but solid",
      body: "Not the biggest market but good quality vendors. Great location at the Town Center - easy to combine with other errands. Wish there were more vendor options.",
      userId: users[3].id,
      marketId: m("corte-madera-farmers-market").id,
    },
    {
      rating: 4,
      title: "Hidden gem",
      body: "A lot of people don't know about this one and that's what makes it special. No crowds, direct access to farmers, and everything is incredibly fresh.",
      userId: users[4].id,
      marketId: m("corte-madera-farmers-market").id,
    },

    // Novato
    {
      rating: 4,
      title: "Great Tuesday evening vibes",
      body: "Love how this market transforms Old Town Novato on Tuesday evenings. The Stemple Creek Ranch meats are exceptional and the community spirit is wonderful.",
      userId: users[0].id,
      marketId: m("novato-farmers-market").id,
    },
    {
      rating: 4,
      title: "North Marin's best kept secret",
      body: "Smaller than the San Rafael markets but the quality is just as good. Great grass-fed meats, organic produce, and friendly atmosphere. Love supporting the local farmers.",
      userId: users[2].id,
      marketId: m("novato-farmers-market").id,
    },
    {
      rating: 5,
      title: "My kids' favorite market",
      body: "The relaxed vibe and spacious layout makes this perfect for families. Fresh produce, great food, and the kids can run around safely in Old Town. We never miss it!",
      userId: users[4].id,
      marketId: m("novato-farmers-market").id,
    },

    // Fairfax
    {
      rating: 5,
      title: "Only in Fairfax!",
      body: "This market captures everything I love about Fairfax - creative, community-oriented, and just a little quirky. The live music adds so much. Star Route Farms produces is incredible.",
      userId: users[1].id,
      marketId: m("fairfax-farmers-market").id,
    },
    {
      rating: 4,
      title: "Bohemian market vibes",
      body: "Feels more like a community gathering than a market (in the best way). Great local kombucha, amazing honey, and produce from farms you can actually visit. Very Fairfax.",
      userId: users[3].id,
      marketId: m("fairfax-farmers-market").id,
    },
    {
      rating: 5,
      title: "Our Wednesday tradition",
      body: "We look forward to this all week. The Green Gulch Farm Japanese vegetables are unlike anything you'll find anywhere else. A truly special market.",
      userId: users[0].id,
      marketId: m("fairfax-farmers-market").id,
    },

    // Sausalito
    {
      rating: 5,
      title: "Markets with a view!",
      body: "Where else can you eat fresh oysters while gazing at the SF skyline? The Sausalito market is a destination experience. Hog Island Oysters + Brickmaiden bread = perfect Friday.",
      userId: users[2].id,
      marketId: m("sausalito-farmers-market").id,
    },
    {
      rating: 4,
      title: "Beautiful waterfront setting",
      body: "Dunphy Park is a gorgeous location for a market. Great produce selection and the seafood is unbeatable. Can be windy - bring a layer!",
      userId: users[0].id,
      marketId: m("sausalito-farmers-market").id,
    },
    {
      rating: 5,
      title: "Don't skip this one",
      body: "Tourist-friendly but still very much a locals' market. The quality of vendors here is outstanding. Pacific Catch always has the freshest fish in town.",
      userId: users[4].id,
      marketId: m("sausalito-farmers-market").id,
    },

    // Point Reyes
    {
      rating: 5,
      title: "Farm country at its finest",
      body: "Being at Toby's Feed Barn surrounded by actual ranches and farms is an experience you can't get anywhere else. Everything here is hyper-local and the quality is extraordinary.",
      userId: users[1].id,
      marketId: m("point-reyes-farmers-market").id,
    },
    {
      rating: 5,
      title: "Worth the drive from anywhere",
      body: "We drive from San Francisco for this market and it's worth every minute. Point Reyes Farmstead Cheese, Bovine Bakery morning buns, Stemple Creek beef - this is Marin food at its absolute best.",
      userId: users[3].id,
      marketId: m("point-reyes-farmers-market").id,
    },
    {
      rating: 4,
      title: "Pastoral perfection",
      body: "Small market but every vendor is exceptional. Make a day of it - hit the market, then drive out to the lighthouse. Peak West Marin experience.",
      userId: users[0].id,
      marketId: m("point-reyes-farmers-market").id,
    },
    {
      rating: 5,
      title: "The real deal",
      body: "This is what a farmers market should be - actual farmers selling food they grew, in the community where they farm. No pretension, just incredible food.",
      userId: users[4].id,
      marketId: m("point-reyes-farmers-market").id,
    },

    // Tiburon
    {
      rating: 5,
      title: "Sunday brunch destination",
      body: "Grab a coffee from Equator, some Brickmaiden bread, Cowgirl cheese and fresh fruit, then picnic at the waterfront. Best Sunday morning in Marin, hands down.",
      userId: users[2].id,
      marketId: m("tiburon-farmers-market").id,
    },
    {
      rating: 4,
      title: "Views for days",
      body: "Angel Island, San Francisco, the bay - the scenery alone is worth the trip. Add in excellent vendors and a relaxed Sunday vibe and you've got something special.",
      userId: users[1].id,
      marketId: m("tiburon-farmers-market").id,
    },
    {
      rating: 4,
      title: "Lovely waterfront market",
      body: "A bit smaller than the Civic Center market but the setting is unbeatable. Three Twins ice cream on a sunny day by the water - does it get better?",
      userId: users[3].id,
      marketId: m("tiburon-farmers-market").id,
    },
  ];

  await prisma.review.createMany({ data: reviewsData });

  console.log("✅ Seeding complete!");
  console.log(`   ${users.length} users`);
  console.log(`   ${markets.length} markets`);
  console.log(`   ${vendors.length} vendors`);
  console.log(`   ${reviewsData.length} reviews`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
