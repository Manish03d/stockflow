import '../src/config/env';
import bcrypt from 'bcryptjs';
import {
  OrderStatus,
  PaymentMethod,
  PaymentProvider,
  PaymentStatus,
  PrismaClient,
  Role,
  SellerStatus,
  InventoryReason,
  NotificationType,
  ModerationStatus,
} from '@prisma/client';
import {
  BANNERS_SEED,
  BRANDS_SEED,
  CATEGORIES_SEED,
  COUPONS_SEED,
  PINCODE_ZONES_SEED,
} from './seed-data';
import { PRODUCTS_SEED } from './seed-products';

const prisma = new PrismaClient();

const SELLERS_SEED = [
  {
    email: 'techhub@stockflow.in',
    name: 'Vikram Mehta',
    phone: '+919845011223',
    storeName: 'TechHub India Official',
    slug: 'techhub-india-official',
    description: 'Authorized electronics, laptops, audio, and creator hardware from Bengaluru.',
    gstin: '29AABCT1332L1ZK',
    ratingAvg: 4.8,
    totalRatings: 1420,
    fulfillmentRate: 98.6,
    returnRate: 1.4,
    trustScore: 95.4,
    warehousePincode: '560001',
    warehouseCity: 'Bengaluru',
    warehouseState: 'Karnataka',
  },
  {
    email: 'urbanstyle@stockflow.in',
    name: 'Ananya Deshmukh',
    phone: '+919820033445',
    storeName: 'UrbanStyle & Active Co.',
    slug: 'urbanstyle-active-co',
    description: 'Curated apparel, footwear, fitness equipment, and outdoor travel gear.',
    gstin: '27AABCU9603R1ZM',
    ratingAvg: 4.6,
    totalRatings: 980,
    fulfillmentRate: 96.4,
    returnRate: 3.1,
    trustScore: 91.2,
    warehousePincode: '400001',
    warehouseCity: 'Mumbai',
    warehouseState: 'Maharashtra',
  },
  {
    email: 'homecraft@stockflow.in',
    name: 'Rajeshwari Kapoor',
    phone: '+919811055667',
    storeName: 'HomeCraft Living & Care',
    slug: 'homecraft-living-care',
    description:
      'Smart home appliances, ergonomic workspace furniture, kitchenware, and clean skincare.',
    gstin: '07AABCH4419K1Z8',
    ratingAvg: 4.7,
    totalRatings: 1150,
    fulfillmentRate: 97.5,
    returnRate: 2.0,
    trustScore: 93.6,
    warehousePincode: '110001',
    warehouseCity: 'New Delhi',
    warehouseState: 'Delhi',
  },
];

const CUSTOMERS_SEED = [
  {
    email: 'arjun.sharma@example.com',
    name: 'Arjun Sharma',
    phone: '+919880112201',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560034',
    line1: '42, 100 Feet Road, Indiranagar',
  },
  {
    email: 'priya.nair@example.com',
    name: 'Priya Nair',
    phone: '+919820223302',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
    line1: '14B, Pali Hill, Bandra West',
  },
  {
    email: 'rohan.verma@example.com',
    name: 'Rohan Verma',
    phone: '+919811334403',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001',
    line1: '78, Connaught Circus',
  },
  {
    email: 'sneha.iyer@example.com',
    name: 'Sneha Iyer',
    phone: '+919840445504',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600001',
    line1: '21, Cathedral Road',
  },
  {
    email: 'kabir.reddy@example.com',
    name: 'Kabir Reddy',
    phone: '+919849556605',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500001',
    line1: '9, Jubilee Hills Road No. 36',
  },
  {
    email: 'meera.kulkarni@example.com',
    name: 'Meera Kulkarni',
    phone: '+919822667706',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    line1: '105, Koregaon Park Lane 5',
  },
  {
    email: 'aditya.patel@example.com',
    name: 'Aditya Patel',
    phone: '+919825778807',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380001',
    line1: '302, C.G. Road, Navrangpura',
  },
  {
    email: 'divya.menon@example.com',
    name: 'Divya Menon',
    phone: '+919847889908',
    city: 'Kochi',
    state: 'Kerala',
    pincode: '682001',
    line1: '18, Marine Drive',
  },
  {
    email: 'karthik.rao@example.com',
    name: 'Karthik Rao',
    phone: '+919845990009',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560103',
    line1: '604, Bellandur Outer Ring Road',
  },
  {
    email: 'isha.bose@example.com',
    name: 'Isha Bose',
    phone: '+919830101110',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700001',
    line1: '55, Park Street',
  },
];

const REVIEW_TEMPLATES = [
  {
    rating: 5,
    title: 'Exceeded expectations for the price',
    comment:
      'Packaging was spotless, GST invoice was accurate, and performance has been rock solid since day one.',
  },
  {
    rating: 5,
    title: 'Delivered next day in Bengaluru',
    comment:
      'Ordered after checking the delivery promise pincode tool. Arrived on schedule and works exactly as described.',
  },
  {
    rating: 4,
    title: 'Great build quality and value',
    comment:
      'Very clean design and thoughtful ergonomics. Tracked the price timeline for two weeks before buying at the dip.',
  },
  {
    rating: 5,
    title: 'Worth every rupee',
    comment:
      'Compared four similar options in the compare drawer and picked this one. Zero regrets after three weeks of daily use.',
  },
  {
    rating: 4,
    title: 'Solid everyday reliability',
    comment: 'Minor learning curve on setup, but once configured it has been completely reliable.',
  },
];

const QUESTION_TEMPLATES = [
  {
    q: 'Does this include a valid GST tax invoice for business input credit?',
    a: 'Yes! Every order generates a GST-compliant PDF invoice automatically from your Orders page.',
  },
  {
    q: 'How long is the warranty in India and how do I claim it?',
    a: 'All units carry official India brand warranty with doorstep or authorized service-center support.',
  },
  {
    q: 'Is Cash on Delivery available for metro pincodes?',
    a: 'Yes, Cash on Delivery is available across all serviceable metro and Tier-1/Tier-2 pincodes.',
  },
];

function buildPriceHistoryPoints(currentPrice: number, mrp: number, goodTimeToBuy: boolean) {
  const now = Date.now();
  const points: Array<{ price: number; mrp: number; recordedAt: Date }> = [];
  const offsets = [90, 82, 74, 65, 56, 47, 38, 29, 21, 14, 7, 3, 0];

  offsets.forEach((daysAgo, index) => {
    const recordedAt = new Date(now - daysAgo * 24 * 60 * 60 * 1000);
    let price = currentPrice;

    if (daysAgo > 0) {
      if (goodTimeToBuy) {
        // Earlier prices were 6% to 18% higher so currentPrice is the 90-day lowest!
        const bump = 1.06 + (index % 4) * 0.04;
        price = Math.min(mrp, Math.round((currentPrice * bump) / 100) * 100);
      } else {
        // Fluctuates +/- 6% around currentPrice
        const factor = index % 3 === 0 ? 0.94 : index % 2 === 0 ? 1.05 : 1.01;
        price = Math.min(mrp, Math.round((currentPrice * factor) / 100) * 100);
      }
    }

    points.push({ price, mrp, recordedAt });
  });

  return points;
}

async function main() {
  console.log('Starting StockFlow database seed...');
  const passwordHash = await bcrypt.hash('StockFlow@123', 10);

  // 1. Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@stockflow.in' },
    update: { name: 'StockFlow Admin', role: Role.ADMIN, isEmailVerified: true },
    create: {
      email: 'admin@stockflow.in',
      name: 'StockFlow Admin',
      phone: '+919900000001',
      passwordHash,
      role: Role.ADMIN,
      isEmailVerified: true,
    },
  });

  // 2. Sellers + SellerProfiles
  const sellerProfiles = [];
  for (const s of SELLERS_SEED) {
    const user = await prisma.user.upsert({
      where: { email: s.email },
      update: { name: s.name, role: Role.SELLER, isEmailVerified: true },
      create: {
        email: s.email,
        name: s.name,
        phone: s.phone,
        passwordHash,
        role: Role.SELLER,
        isEmailVerified: true,
      },
    });

    const profile = await prisma.sellerProfile.upsert({
      where: { userId: user.id },
      update: {
        storeName: s.storeName,
        status: SellerStatus.APPROVED,
        ratingAvg: s.ratingAvg,
        totalRatings: s.totalRatings,
        fulfillmentRate: s.fulfillmentRate,
        returnRate: s.returnRate,
        trustScore: s.trustScore,
      },
      create: {
        userId: user.id,
        storeName: s.storeName,
        slug: s.slug,
        description: s.description,
        gstin: s.gstin,
        status: SellerStatus.APPROVED,
        ratingAvg: s.ratingAvg,
        totalRatings: s.totalRatings,
        fulfillmentRate: s.fulfillmentRate,
        returnRate: s.returnRate,
        trustScore: s.trustScore,
        warehousePincode: s.warehousePincode,
        warehouseCity: s.warehouseCity,
        warehouseState: s.warehouseState,
      },
    });
    sellerProfiles.push(profile);
  }

  // 3. Customers + Addresses
  const customers = [];
  for (const c of CUSTOMERS_SEED) {
    const customer = await prisma.user.upsert({
      where: { email: c.email },
      update: { name: c.name, phone: c.phone, isEmailVerified: true },
      create: {
        email: c.email,
        name: c.name,
        phone: c.phone,
        passwordHash,
        role: Role.CUSTOMER,
        isEmailVerified: true,
      },
    });

    const existingAddrCount = await prisma.address.count({ where: { userId: customer.id } });
    if (existingAddrCount === 0) {
      await prisma.address.create({
        data: {
          userId: customer.id,
          label: 'Home',
          fullName: c.name,
          phone: c.phone,
          line1: c.line1,
          city: c.city,
          state: c.state,
          pincode: c.pincode,
          isDefault: true,
        },
      });
    }
    customers.push(customer);
  }

  // 4. Categories (12 top-level + 24 sub-categories)
  const categoryMap = new Map<string, string>();
  for (let i = 0; i < CATEGORIES_SEED.length; i++) {
    const cat = CATEGORIES_SEED[i]!;
    const parent = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, icon: cat.icon, description: cat.description, sortOrder: i + 1 },
      create: {
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon,
        description: cat.description,
        imageUrl: `https://picsum.photos/seed/cat-${cat.slug}/600/400`,
        sortOrder: i + 1,
      },
    });
    categoryMap.set(cat.slug, parent.id);

    for (let j = 0; j < cat.children.length; j++) {
      const child = cat.children[j]!;
      const sub = await prisma.category.upsert({
        where: { slug: child.slug },
        update: {
          name: child.name,
          description: child.description,
          parentId: parent.id,
          sortOrder: j + 1,
        },
        create: {
          name: child.name,
          slug: child.slug,
          description: child.description,
          imageUrl: `https://picsum.photos/seed/cat-${child.slug}/600/400`,
          parentId: parent.id,
          sortOrder: j + 1,
        },
      });
      categoryMap.set(child.slug, sub.id);
    }
  }

  // 5. Brands (15)
  const brandMap = new Map<string, string>();
  for (const b of BRANDS_SEED) {
    const brand = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: { name: b.name, description: b.description, isFeatured: b.isFeatured },
      create: {
        name: b.name,
        slug: b.slug,
        description: b.description,
        logoUrl: `https://picsum.photos/seed/brand-${b.slug}/240/240`,
        isFeatured: b.isFeatured,
      },
    });
    brandMap.set(b.slug, brand.id);
  }

  // 6. Pincode Zones
  for (const pz of PINCODE_ZONES_SEED) {
    await prisma.pincodeZone.upsert({
      where: { pincode: pz.pincode },
      update: pz,
      create: pz,
    });
  }

  // 7. Coupons
  const now = new Date();
  const sixMonthsLater = new Date(now.getTime() + 180 * 24 * 60 * 60 * 1000);
  for (const cp of COUPONS_SEED) {
    await prisma.coupon.upsert({
      where: { code: cp.code },
      update: { ...cp, validFrom: now, validUntil: sixMonthsLater, isActive: true },
      create: { ...cp, validFrom: now, validUntil: sixMonthsLater, isActive: true },
    });
  }

  // 8. Banners
  const existingBanners = await prisma.banner.count();
  if (existingBanners === 0) {
    await prisma.banner.createMany({ data: BANNERS_SEED });
  }

  // 9. Products (84), Variants, Images, Attributes, PriceHistory, InventoryMovement, Reviews, Q&A
  const productBySlug = new Map<
    string,
    {
      id: string;
      title: string;
      sellerId: string;
      defaultVariantId: string;
      defaultPrice: number;
      defaultMrp: number;
      defaultSku: string;
      gstRate: number;
      imageUrl: string;
    }
  >();

  for (let idx = 0; idx < PRODUCTS_SEED.length; idx++) {
    const p = PRODUCTS_SEED[idx]!;
    const seller = sellerProfiles[p.sellerIndex]!;
    const categoryId = categoryMap.get(p.categorySlug);
    const brandId = brandMap.get(p.brandSlug);

    if (!categoryId || !brandId) {
      throw new Error(
        `Missing category (${p.categorySlug}) or brand (${p.brandSlug}) for ${p.slug}`,
      );
    }

    const existing = await prisma.product.findUnique({
      where: { slug: p.slug },
      include: { variants: true, images: true },
    });

    let productId: string;
    let defaultVariantId: string;
    let defaultPrice: number;
    let defaultMrp: number;
    let defaultSku: string;
    const primaryImgUrl = `https://picsum.photos/seed/${p.slug}-1/800/800`;

    if (!existing) {
      const ratingAvg = Number((4.2 + (idx % 8) * 0.1).toFixed(1));
      const created = await prisma.product.create({
        data: {
          sellerId: seller.id,
          categoryId,
          brandId,
          title: p.title,
          slug: p.slug,
          subtitle: p.subtitle,
          description: `${p.description} Engineered for everyday Indian consumers with verified seller quality checks, transparent GST billing, and live stock tracking.`,
          highlights: p.highlights,
          tags: p.tags,
          gstRate: p.gstRate,
          ratingAvg,
          reviewCount: 2 + (idx % 3),
          salesCount: 25 + idx * 7,
          isFeatured: Boolean(p.isFeatured),
          isTrending: Boolean(p.isTrending),
          isNewArrival: Boolean(p.isNewArrival),
          publishedAt: new Date(now.getTime() - (idx % 30) * 24 * 60 * 60 * 1000),
          images: {
            create: [
              {
                url: primaryImgUrl,
                altText: `${p.title} primary view`,
                sortOrder: 1,
                isPrimary: true,
              },
              {
                url: `https://picsum.photos/seed/${p.slug}-2/800/800`,
                altText: `${p.title} detail view`,
                sortOrder: 2,
                isPrimary: false,
              },
            ],
          },
          attributes: {
            create: p.attributes.map((attr, aIdx) => ({
              name: attr.name,
              value: attr.value,
              unit: attr.unit,
              isFilterable: true,
              isComparable: true,
              sortOrder: aIdx + 1,
            })),
          },
          variants: {
            create: p.variants.map((v, vIdx) => ({
              sku: v.sku,
              title: v.title,
              price: v.price,
              mrp: v.mrp,
              stock: v.stock,
              lowStockThreshold: 5,
              attributes: v.attributes,
              isDefault: v.isDefault ?? vIdx === 0,
            })),
          },
        },
        include: { variants: true },
      });

      productId = created.id;
      const defVar = created.variants.find((v) => v.isDefault) ?? created.variants[0]!;
      defaultVariantId = defVar.id;
      defaultPrice = defVar.price;
      defaultMrp = defVar.mrp;
      defaultSku = defVar.sku;

      // PriceHistory + Initial InventoryMovements
      for (const variant of created.variants) {
        const points = buildPriceHistoryPoints(
          variant.price,
          variant.mrp,
          Boolean(p.goodTimeToBuy),
        );
        await prisma.priceHistory.createMany({
          data: points.map((pt) => ({
            variantId: variant.id,
            price: pt.price,
            mrp: pt.mrp,
            recordedAt: pt.recordedAt,
          })),
        });

        await prisma.inventoryMovement.create({
          data: {
            variantId: variant.id,
            delta: variant.stock,
            stockAfter: variant.stock,
            reason: InventoryReason.INITIAL_STOCK,
            note: 'Initial catalog seed stock',
            actorId: admin.id,
          },
        });
      }

      // Reviews (2 per product on first 40 products, 1 on rest = 124+ reviews)
      const reviewsCountForProduct = idx < 40 ? 2 : 1;
      for (let rIdx = 0; rIdx < reviewsCountForProduct; rIdx++) {
        const customer = customers[(idx + rIdx) % customers.length]!;
        const tmpl = REVIEW_TEMPLATES[(idx + rIdx) % REVIEW_TEMPLATES.length]!;
        const review = await prisma.review.create({
          data: {
            productId: created.id,
            userId: customer.id,
            rating: tmpl.rating,
            title: tmpl.title,
            comment: tmpl.comment,
            images:
              rIdx === 0 && idx % 4 === 0
                ? [`https://picsum.photos/seed/rev-${p.slug}/400/400`]
                : [],
            isVerifiedPurchase: true,
            helpfulCount: 1 + ((idx + rIdx) % 9),
            status: ModerationStatus.PUBLISHED,
          },
        });

        // Add 1 helpful vote from another customer
        const voter = customers[(idx + rIdx + 3) % customers.length]!;
        if (voter.id !== customer.id) {
          await prisma.reviewVote.create({
            data: { reviewId: review.id, userId: voter.id, isHelpful: true },
          });
        }
      }

      // Q&A on first 36 products
      if (idx < 36) {
        const asker = customers[(idx + 2) % customers.length]!;
        const qa = QUESTION_TEMPLATES[idx % QUESTION_TEMPLATES.length]!;
        const sellerUser = await prisma.user.findUniqueOrThrow({ where: { id: seller.userId } });
        await prisma.question.create({
          data: {
            productId: created.id,
            userId: asker.id,
            text: qa.q,
            answers: {
              create: {
                userId: sellerUser.id,
                text: qa.a,
                isSellerAnswer: true,
              },
            },
          },
        });
      }
    } else {
      productId = existing.id;
      const defVar = existing.variants.find((v) => v.isDefault) ?? existing.variants[0]!;
      defaultVariantId = defVar.id;
      defaultPrice = defVar.price;
      defaultMrp = defVar.mrp;
      defaultSku = defVar.sku;
    }

    productBySlug.set(p.slug, {
      id: productId,
      title: p.title,
      sellerId: seller.id,
      defaultVariantId,
      defaultPrice,
      defaultMrp,
      defaultSku,
      gstRate: p.gstRate,
      imageUrl: primaryImgUrl,
    });
  }

  // 10. Smart Bundles ("Complete the Set")
  const BUNDLES_SPEC = [
    {
      title: '5G Flagship Power Kit',
      slug: 'bundle-5g-flagship-power-kit',
      description:
        'Pair the VoltEdge X1 Pro 5G with a 100W GaN wall adapter and 20,000mAh laptop power bank.',
      primarySlug: 'voltedge-x1-pro-5g',
      itemSlugs: ['voltedge-x1-pro-5g', 'voltedge-gan-100w-charger', 'voltedge-magcharge-20000'],
      discountPercent: 12,
    },
    {
      title: 'Remote Developer Desk Set',
      slug: 'bundle-remote-developer-desk-set',
      description: 'AeroBook 14 OLED + 27" 4K USB-C Monitor + 11-in-1 Thunderbolt Dock.',
      primarySlug: 'kromatech-aerobook-14-oled',
      itemSlugs: [
        'kromatech-aerobook-14-oled',
        'kromatech-vision-27-4k-monitor',
        'kromatech-11-in-1-usbc-dock',
      ],
      discountPercent: 10,
    },
    {
      title: 'Mechanical Typing & Gaming Trio',
      slug: 'bundle-mechanical-typing-trio',
      description: '75% Gasket Wireless Keyboard, 54g Esports Mouse, and XL Cordura Desk Mat.',
      primarySlug: 'keyforge-tactile-75-keyboard',
      itemSlugs: [
        'keyforge-tactile-75-keyboard',
        'keyforge-feather-54g-mouse',
        'keyforge-cordura-xl-desk-mat',
      ],
      discountPercent: 15,
    },
    {
      title: 'Solo Creator Reel & Vlog Kit',
      slug: 'bundle-creator-reel-vlog-kit',
      description: 'Mirrorless Camera Kit + Carbon Travel Tripod + Dual Wireless Lavalier Mics.',
      primarySlug: 'lenscraft-alpha-m5-mirrorless',
      itemSlugs: [
        'lenscraft-alpha-m5-mirrorless',
        'lenscraft-carbonlite-tripod',
        'lenscraft-voxmic-wireless',
      ],
      discountPercent: 12,
    },
    {
      title: 'Specialty Coffee Morning Set',
      slug: 'bundle-specialty-coffee-set',
      description: '15-Bar PID Espresso Maker paired with the 0.9L Precision Gooseneck Kettle.',
      primarySlug: 'brewcraft-barista-espresso',
      itemSlugs: ['brewcraft-barista-espresso', 'brewcraft-gowarm-kettle'],
      discountPercent: 10,
    },
    {
      title: 'Clean Air Home Protection Pack',
      slug: 'bundle-clean-air-protection-pack',
      description: 'PureAir Sense H13 Purifier plus a spare 3000-hour HEPA H13 cartridge.',
      primarySlug: 'pureair-sense-h13-purifier',
      itemSlugs: ['pureair-sense-h13-purifier', 'pureair-h13-replacement-filter'],
      discountPercent: 10,
    },
    {
      title: 'Ergonomic Posture Upgrade',
      slug: 'bundle-ergonomic-posture-upgrade',
      description:
        'SpinePro Mesh Task Chair + Walnut Monitor Riser + Glare-Free Monitor Light Bar.',
      primarySlug: 'ergodesk-spinepro-mesh-chair',
      itemSlugs: [
        'ergodesk-spinepro-mesh-chair',
        'ergodesk-walnut-monitor-riser',
        'ergodesk-clamplight-monitor-bar',
      ],
      discountPercent: 14,
    },
    {
      title: 'Weekend Trek & Fitness Pack',
      slug: 'bundle-weekend-trek-fitness',
      description: 'Summit 55L Rucksack + 1L Vacuum Flask + SpeedSpin Jump Rope.',
      primarySlug: 'treknorth-summit-55l-rucksack',
      itemSlugs: [
        'treknorth-summit-55l-rucksack',
        'treknorth-glacier-1000ml-flask',
        'aerofit-speedspin-jump-rope',
      ],
      discountPercent: 12,
    },
    {
      title: 'Daily Barrier Skincare Routine',
      slug: 'bundle-daily-skincare-routine',
      description: 'Niacinamide 10% Serum + Ceramide Moisturizer + Invisible SPF 50 Gel.',
      primarySlug: 'vedacare-niacinamide-10-serum',
      itemSlugs: [
        'vedacare-niacinamide-10-serum',
        'vedacare-ceramide-moisturizer',
        'vedacare-hydra-sunscreen-spf50',
      ],
      discountPercent: 15,
    },
    {
      title: 'SDE Interview & Focus Kit',
      slug: 'bundle-sde-interview-focus',
      description:
        'Designing Data-Intensive Applications + System Design Interview Box Set + QuietFlow ANC Headphones.',
      primarySlug: 'book-designing-data-intensive-applications',
      itemSlugs: [
        'book-designing-data-intensive-applications',
        'book-system-design-interview-set',
        'soundpulse-quietflow-anc',
      ],
      discountPercent: 12,
    },
  ];

  for (const b of BUNDLES_SPEC) {
    const primary = productBySlug.get(b.primarySlug);
    if (!primary) continue;
    const existingBundle = await prisma.bundle.findUnique({ where: { slug: b.slug } });
    if (!existingBundle) {
      await prisma.bundle.create({
        data: {
          title: b.title,
          slug: b.slug,
          description: b.description,
          primaryProductId: primary.id,
          discountPercent: b.discountPercent,
          items: {
            create: b.itemSlugs
              .map((s, idx) => {
                const prod = productBySlug.get(s);
                return prod ? { variantId: prod.defaultVariantId, sortOrder: idx + 1 } : null;
              })
              .filter((x): x is { variantId: string; sortOrder: number } => x !== null),
          },
        },
      });
    }
  }

  // 11. Sample Orders, Alerts & Notifications for first customer
  const firstCustomer = customers[0]!;
  const existingOrders = await prisma.order.count();
  if (existingOrders === 0) {
    const sampleProducts = [
      productBySlug.get('soundpulse-quietflow-anc')!,
      productBySlug.get('keyforge-tactile-75-keyboard')!,
      productBySlug.get('vedacare-hydra-sunscreen-spf50')!,
    ];

    for (let i = 0; i < sampleProducts.length; i++) {
      const prod = sampleProducts[i]!;
      const customer = customers[i]!;
      const status =
        i === 0 ? OrderStatus.DELIVERED : i === 1 ? OrderStatus.SHIPPED : OrderStatus.PLACED;
      const gstAmount = Math.round((prod.defaultPrice * prod.gstRate) / (100 + prod.gstRate));
      const orderNumber = `SF-2026-000${i + 1}`;

      const order = await prisma.order.create({
        data: {
          orderNumber,
          userId: customer.id,
          addressSnapshot: {
            fullName: customer.name,
            phone: customer.phone ?? '+919880112201',
            line1: '42, 100 Feet Road, Indiranagar',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560034',
            country: 'India',
          },
          subtotal: prod.defaultPrice,
          discount: 0,
          deliveryFee: 0,
          gstTotal: gstAmount,
          total: prod.defaultPrice,
          paymentMethod: i === 2 ? PaymentMethod.COD : PaymentMethod.RAZORPAY,
          status,
          deliveredAt:
            status === OrderStatus.DELIVERED
              ? new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)
              : null,
          items: {
            create: {
              productId: prod.id,
              variantId: prod.defaultVariantId,
              sellerId: prod.sellerId,
              productName: prod.title,
              variantTitle: 'Default Edition',
              sku: prod.defaultSku,
              imageUrl: prod.imageUrl,
              unitPrice: prod.defaultPrice,
              unitMrp: prod.defaultMrp,
              gstRate: prod.gstRate,
              gstAmount,
              quantity: 1,
              lineTotal: prod.defaultPrice,
            },
          },
          statusHistory: {
            create: [
              {
                status: OrderStatus.PLACED,
                note: 'Order placed by customer',
                actorId: customer.id,
              },
              ...(status !== OrderStatus.PLACED
                ? [{ status, note: `Order updated to ${status}`, actorId: admin.id }]
                : []),
            ],
          },
          payments: {
            create: {
              provider: i === 2 ? PaymentProvider.COD : PaymentProvider.MOCK,
              method: i === 2 ? PaymentMethod.COD : PaymentMethod.RAZORPAY,
              status:
                status === OrderStatus.DELIVERED || i === 1
                  ? PaymentStatus.CAPTURED
                  : PaymentStatus.PENDING,
              amount: prod.defaultPrice,
              currency: 'INR',
            },
          },
        },
      });

      await prisma.notification.create({
        data: {
          userId: customer.id,
          type: NotificationType.ORDER_UPDATE,
          title: `Order ${order.orderNumber} ${status.toLowerCase()}`,
          message: `Your order for ${prod.title} is currently ${status}.`,
          link: `/orders/${order.id}`,
        },
      });
    }

    // Seed a StockAlert for the out-of-stock silver powerbank variant
    const oosVariant = await prisma.productVariant.findUnique({ where: { sku: 'VE-PB20-SLV' } });
    if (oosVariant) {
      await prisma.stockAlert.upsert({
        where: { userId_variantId: { userId: firstCustomer.id, variantId: oosVariant.id } },
        update: {},
        create: {
          userId: firstCustomer.id,
          variantId: oosVariant.id,
          email: firstCustomer.email,
        },
      });
    }

    // Seed a PriceAlert
    const laptopProd = productBySlug.get('kromatech-aerobook-14-oled')!;
    await prisma.priceAlert.upsert({
      where: {
        userId_variantId: { userId: firstCustomer.id, variantId: laptopProd.defaultVariantId },
      },
      update: {},
      create: {
        userId: firstCustomer.id,
        variantId: laptopProd.defaultVariantId,
        targetPrice: 7999900,
        email: firstCustomer.email,
      },
    });
  }

  const [catCount, brandCount, productCount, variantCount, pincodeCount] = await Promise.all([
    prisma.category.count(),
    prisma.brand.count(),
    prisma.product.count(),
    prisma.productVariant.count(),
    prisma.pincodeZone.count(),
  ]);

  console.log(
    `Seed complete: ${catCount} categories (incl. sub-categories), ${brandCount} brands, ${productCount} products, ${variantCount} variants, ${pincodeCount} pincode zones.`,
  );
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
