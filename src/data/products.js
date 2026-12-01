const imageUrl = (photo, width = 900) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=88`;
const NEW_ARRIVAL_WINDOW_MS = 14 * 24 * 60 * 60 * 1000;

// Demo catalogue only. Stock, prices, ratings and review counts are illustrative.
// Row fields: id, brand, name, gender, category, subcategory, price, originalPrice,
// Unsplash photo id, created date, available sizes, available colours. Optional tail:
// isFeatured, isBestSeller, custom collection tags.
const rows = [
  ['puma-essentials-tee','Puma','Men’s Essentials Logo T-Shirt','men','T-Shirts','Graphic Tees',1299,1999,'photo-1521572163474-6864f9cf17ab','2026-11-29',['S','M','L','XL'],['Black','White','Olive']],
  ['zara-ribbed-top','Zara','Ribbed Knit Top','women','Tops','Knit Tops',1790,2590,'photo-1551163943-3f6a855d1153','2026-11-28',['XS','S','M','L'],['Ivory','Black','Stone']],
  ['nike-club-tee','Nike','Sportswear Club T-Shirt','men','T-Shirts','Everyday Tees',1495,1995,'photo-1503341504253-dff4815485f1','2026-11-26',['S','M','L','XL'],['White','Black','Navy']],
  ['hm-satin-dress','H&M','Draped Satin Midi Dress','women','Dresses','Midi Dresses',2299,3299,'photo-1566174053879-31528523f8ae','2026-11-24',['XS','S','M','L'],['Burgundy','Black','Champagne']],
  ['levis-denim-trucker','Levi’s','Original Denim Trucker Jacket','men','Jackets','Denim Jackets',4999,6999,'photo-1543076447-215ad9ba6923','2026-11-22',['S','M','L','XL'],['Indigo','Black']],
  ['adidas-samba-og','Adidas','Samba OG Leather Sneakers','men','Sneakers','Low-Top Sneakers',9999,11999,'photo-1542291026-7eec264c27ff','2026-11-30',['UK 6','UK 7','UK 8','UK 9','UK 10'],['White','Black','Green']],
  ['uniqlo-oxford-shirt','Uniqlo','Oxford Button-Down Shirt','men','Shirts','Oxford Shirts',2490,2990,'photo-1598033129183-c4f50c736f10','2026-11-30',['S','M','L','XL'],['Blue','White','Stripe']],
  ['tommy-classic-polo','Tommy Hilfiger','Classic Flag Polo Shirt','men','Shirts','Polo Shirts',4299,5999,'photo-1627225924765-552d49cf47ad','2026-11-27',['S','M','L','XL'],['Navy','White','Red']],
  ['ralph-cable-knit','Ralph Lauren','Cable-Knit Cotton Sweater','women','Tops','Knitwear',11999,14999,'photo-1576566588028-4147f3842f27','2026-11-25',['XS','S','M','L'],['Cream','Navy','Camel']],
  ['calvin-hoodie','Calvin Klein','Monogram Relaxed Hoodie','men','T-Shirts','Sweatshirts',6999,8999,'photo-1556821840-3a63f95609a7','2026-11-23',['S','M','L','XL'],['Grey','Black','Cream']],
  ['zara-wide-leg','Zara','High-Rise Wide-Leg Jeans','women','Jeans','Wide-Leg Jeans',3290,4590,'photo-1541099649105-f69ad21f3246','2026-11-21',['26','28','30','32'],['Mid Blue','Black','Ecru']],
  ['levis-501-original','Levi’s','501 Original Fit Jeans','men','Jeans','Straight Jeans',5999,7499,'photo-1542272604-787c3835535d','2026-11-19',['30','32','34','36'],['Indigo','Washed Black']],
  ['mango-embroidered-kurta','Mango','Embroidered Cotton Kurta','women','Ethnic Wear','Kurtas',3790,4990,'photo-1610030469983-98e550d6193c','2026-11-18',['S','M','L','XL'],['Rust','Ivory','Teal']],
  ['converse-chuck-70','Converse','Chuck 70 High-Top Sneakers','men','Sneakers','High-Top Sneakers',6999,8499,'photo-1495555961986-6d4c1ecb7be3','2026-11-17',['UK 6','UK 7','UK 8','UK 9'],['Black','Parchment','White']],
  ['puma-suede-classic','Puma','Suede Classic XXI Sneakers','men','Sneakers','Low-Top Sneakers',5499,6999,'photo-1525966222134-fcfa99b8ae77','2026-11-15',['UK 6','UK 7','UK 8','UK 9'],['Black','Red','Beige']],
  ['massimo-tailored-trouser','Massimo Dutti','Pleated Tailored Trousers','men','Trousers','Tailored Trousers',6990,8990,'photo-1594633312681-425c7b97ccd1','2026-11-14',['30','32','34','36'],['Charcoal','Navy','Taupe']],
  ['hm-slingback','H&M','Pointed Slingback Heels','women','Footwear','Heels',2999,3999,'photo-1543163521-1bf539c55dd2','2026-11-13',['UK 4','UK 5','UK 6','UK 7'],['Black','Red','Nude']],
  ['zara-mini-shoulder','Zara','Mini Shoulder Bag','women','Bags','Shoulder Bags',2590,3590,'photo-1584917865442-de89df76afd3','2026-11-12',['One size'],['Black','Burgundy','Cream']],
  ['gucci-leather-belt','Gucci','Leather Belt with Interlocking Detail','men','Accessories','Belts',28900,34900,'photo-1624222247344-550fb8c7b8f7','2026-11-11',['80','85','90','95'],['Black','Brown']],
  ['nike-chronograph','Nike','Essential Chronograph Watch','men','Watches','Chronograph Watches',8995,11995,'photo-1524805444758-089113d48a6d','2026-11-10',['One size'],['Black','Silver']],
  ['armani-pendant','Armani','Minimal Pendant Necklace','women','Jewellery','Necklaces',11999,14999,'photo-1611591437281-460bfbe1220a','2026-11-09',['One size'],['Gold','Silver']],
  ['north-face-nuptse','The North Face','1996 Retro Nuptse Jacket','men','Jackets','Puffer Jackets',23999,28999,'photo-1544923246-77307dd654cb','2026-11-08',['S','M','L','XL'],['Black','Olive','Red']],
  ['cos-wool-coat','COS','Double-Faced Wool Coat','women','Jackets','Wool Coats',22000,28000,'photo-1539533018447-63fcce2678e3','2026-11-07',['XS','S','M','L'],['Camel','Black','Grey']],
  ['uniqlo-cotton-tee','Uniqlo','Supima Cotton Crew Neck T-Shirt','women','Tops','Everyday Tees',990,1490,'photo-1523381210434-271e8be1f52b','2026-11-06',['XS','S','M','L'],['White','Black','Pink']],
  ['diesel-denim-shirt','Diesel','D-Rise Denim Overshirt','men','Shirts','Denim Shirts',15900,19900,'photo-1598554747436-c9293d6a588f','2026-11-05',['S','M','L','XL'],['Indigo','Washed Blue']],
  ['prada-nylon-tote','Prada','Re-Nylon Mini Tote','women','Bags','Tote Bags',145000,165000,'photo-1590874103328-eac38a683ce7','2026-11-03',['One size'],['Black','Sage']],
  ['reebok-club-c','Reebok','Club C 85 Vintage Sneakers','men','Sneakers','Low-Top Sneakers',6999,8999,'photo-1552346154-21d32810aba3','2026-11-01',['UK 6','UK 7','UK 8','UK 9'],['White','Chalk','Green']],
  ['mango-floral-maxi','Mango','Printed Fluid Maxi Dress','women','Dresses','Maxi Dresses',4590,5990,'photo-1496747611176-843222e1e57c','2026-10-29',['XS','S','M','L'],['Floral','Blue','Black']],
  ['nike-dri-fit-tee','Nike','Dri-FIT Training T-Shirt','men','T-Shirts','Performance Tees',1895,2495,'photo-1562157873-818bc0726f68','2026-11-30',['S','M','L','XL','XXL'],['Black','White','Volt']],
  ['zara-linen-shirt','Zara','Relaxed Linen Blend Shirt','men','Shirts','Linen Shirts',2990,3990,'photo-1603252109303-2751441dd157','2026-11-29',['S','M','L','XL'],['Ecru','Sky Blue','Olive']],
  ['levis-western-shirt','Levi’s','Western Denim Shirt','men','Shirts','Denim Shirts',4499,5999,'photo-1602810318383-e386cc2a3ccf','2026-11-28',['S','M','L','XL'],['Mid Blue','Dark Indigo']],
  ['hm-straight-jeans','H&M','Straight Regular Jeans','men','Jeans','Straight Jeans',2299,3299,'photo-1511196044526-5cb3bcb7071b','2026-11-27',['30','32','34','36'],['Blue','Black']],
  ['ck-slim-chinos','Calvin Klein','Slim Cotton Chinos','men','Trousers','Chinos',6499,8499,'photo-1473966968600-fa801b869a1a','2026-11-26',['30','32','34','36'],['Stone','Navy','Black']],
  ['tommy-tapered-trousers','Tommy Hilfiger','Tapered Twill Trousers','men','Trousers','Casual Trousers',5799,7999,'photo-1506629905607-d9d0c7f5a6bf','2026-11-25',['30','32','34','36'],['Khaki','Navy']],
  ['zara-bomber-jacket','Zara','Textured Bomber Jacket','men','Jackets','Bomber Jackets',5990,7990,'photo-1551028719-00167b16eac5','2026-11-24',['S','M','L','XL'],['Black','Olive']],
  ['adidas-track-jacket','Adidas','Adicolor Classics Track Jacket','men','Jackets','Track Jackets',5999,7999,'photo-1551488831-00ddcb6c6bd3','2026-11-23',['S','M','L','XL'],['Black','Navy','Green']],
  ['new-balance-574','New Balance','574 Core Suede Sneakers','men','Sneakers','Lifestyle Sneakers',10999,12999,'photo-1539185441755-769473a23570','2026-11-22',['UK 6','UK 7','UK 8','UK 9','UK 10'],['Grey','Navy','White']],
  ['adidas-ultraboost','Adidas','Ultraboost Light Running Shoes','men','Sneakers','Running Shoes',16999,19999,'photo-1600185365483-26d7a4cc7519','2026-11-21',['UK 6','UK 7','UK 8','UK 9','UK 10'],['Black','White']],
  ['tommy-leather-watch','Tommy Hilfiger','Henry Leather Strap Watch','men','Watches','Leather Watches',11999,15999,'photo-1523170335258-f5ed11844a49','2026-11-20',['One size'],['Brown','Black']],
  ['nike-crossbody','Nike','Heritage Crossbody Bag','men','Accessories','Crossbody Bags',2295,2995,'photo-1548036328-c9fa89d128fa','2026-11-19',['One size'],['Black','Olive']],
  ['zara-wrap-dress','Zara','Printed Wrap Midi Dress','women','Dresses','Wrap Dresses',3990,5290,'photo-1515886657613-9f3515b0c78f','2026-11-30',['XS','S','M','L'],['Rust','Black','Floral']],
  ['hm-poplin-dress','H&M','Cotton Poplin Shirt Dress','women','Dresses','Shirt Dresses',2799,3799,'photo-1595777457583-95e059d581b8','2026-11-29',['XS','S','M','L','XL'],['White','Blue','Black']],
  ['ralph-knit-top','Ralph Lauren','Ribbed Cotton Boatneck Top','women','Tops','Knit Tops',6999,8999,'photo-1578681994506-b8f463449011','2026-11-28',['XS','S','M','L'],['Cream','Navy','Red']],
  ['mango-satin-cami','Mango','Satin Cowl-Neck Camisole','women','Tops','Camisoles',2490,3290,'photo-1564257577-d18b1c0a469b','2026-11-27',['XS','S','M','L'],['Champagne','Black','Rose']],
  ['levis-ribcage-jeans','Levi’s','Ribcage Straight Ankle Jeans','women','Jeans','Straight Jeans',6999,8999,'photo-1584370848010-d7fe6bc767ec','2026-11-26',['25','27','29','31'],['Light Blue','Indigo']],
  ['zara-flare-jeans','Zara','Mid-Rise Flared Jeans','women','Jeans','Flared Jeans',3290,4590,'photo-1551854838-212c50b4c184','2026-11-25',['26','28','30','32'],['Indigo','Black']],
  ['fabindia-block-kurta','Fabindia','Hand-Block Print Cotton Kurta','women','Ethnic Wear','Printed Kurtas',3499,4499,'photo-1583391733958-6c78276477e8','2026-11-24',['S','M','L','XL'],['Indigo','Rust','Ivory']],
  ['biba-kurta-set','Biba','Embroidered Kurta and Trouser Set','women','Ethnic Wear','Kurta Sets',5999,7999,'photo-1597983073493-88cd35cf93a0','2026-11-23',['S','M','L','XL'],['Magenta','Teal','Mustard']],
  ['adidas-gazelle-women','Adidas','Gazelle Indoor Sneakers','women','Footwear','Lifestyle Sneakers',10999,12999,'photo-1551107696-a4b0c5a0d9a2','2026-11-22',['UK 4','UK 5','UK 6','UK 7','UK 8'],['Pink','Green','White']],
  ['aldo-ballet-flat','Aldo','Mirella Leather Ballet Flats','women','Footwear','Flats',5999,7999,'photo-1515347619252-60a4bf4fff4f','2026-11-21',['UK 4','UK 5','UK 6','UK 7'],['Black','Nude','Red']],
  ['charles-keith-tote','Charles & Keith','Structured Top-Handle Tote','women','Bags','Tote Bags',7999,9999,'photo-1544816155-12df9643f363','2026-11-20',['One size'],['Black','Tan','Cream']],
  ['mk-crossbody','Michael Kors','Jet Set Pebbled Crossbody','women','Bags','Crossbody Bags',18999,23999,'photo-1566150905458-1bf1fc113f0d','2026-11-19',['One size'],['Brown','Black','Vanilla']],
  ['swarovski-stud-earrings','Swarovski','Una Angelic Stud Earrings','women','Jewellery','Earrings',8999,10999,'photo-1535632066927-ab7c9ab60908','2026-11-18',['One size'],['Silver','Gold']],
  ['mango-chain-necklace','Mango','Layered Chain Necklace','women','Jewellery','Necklaces',1790,2490,'photo-1617038220319-276d3cfab638','2026-11-17',['One size'],['Gold','Silver']],
  ['zara-leather-belt','Zara','Leather Waist Belt','women','Accessories','Belts',1990,2690,'photo-1553062407-98eeb64c6a62','2026-11-16',['S','M','L'],['Black','Tan']],
  ['hm-cashmere-scarf','H&M','Wool-Blend Fringe Scarf','women','Accessories','Scarves',1499,1999,'photo-1601924994987-69e26d50dc26','2026-11-15',['One size'],['Grey','Camel','Berry']],
  ['nike-windrunner','Nike','Windrunner Lightweight Jacket','men','Jackets','Windbreakers',6995,8995,'photo-1516257984-b1b4d707412e','2026-11-14',['S','M','L','XL'],['Black','Blue','Volt']],
  ['gucci-horsebit-loafer','Gucci','Horsebit Leather Loafers','women','Footwear','Loafers',89500,105000,'photo-1531310197839-ccf54634509e','2026-11-13',['UK 4','UK 5','UK 6','UK 7'],['Black','Brown']],
  ['prada-re-edition-bag','Prada','Re-Edition Saffiano Mini Bag','women','Bags','Mini Bags',125000,145000,'photo-1591561954557-26941169b49e','2026-11-12',['One size'],['Black','Silver']],
  ['ck-logo-tee','Calvin Klein','Cotton Logo Crewneck T-Shirt','men','T-Shirts','Logo Tees',3499,4499,'photo-1503342217505-b0a15ec3261c','2026-11-11',['S','M','L','XL'],['White','Black','Grey']],
  ['uniqlo-smart-ankle-pants','Uniqlo','Smart Ankle Trousers','men','Trousers','Tailored Trousers',2990,3990,'photo-1624378439575-d8705ad7ae80','2026-11-10',['30','32','34','36'],['Black','Navy','Grey']],
  ['hm-floral-midi','H&M','Floral Chiffon Midi Dress','women','Dresses','Midi Dresses',2499,3499,'photo-1612336307429-8a898d10e223','2026-11-09',['XS','S','M','L'],['Floral','Blue','Pink']],
  ['puma-mayze-sneakers','Puma','Mayze Classic Platform Sneakers','women','Footwear','Platform Sneakers',7999,9999,'photo-1608231387042-66d1773070a5','2026-11-08',['UK 4','UK 5','UK 6','UK 7'],['White','Pink','Black']],
  ['levis-denim-mini','Levi’s','Denim Trucker Mini Skirt','women','Jeans','Denim Skirts',3999,5299,'photo-1529139574466-a303027c1d8b','2026-11-07',['25','27','29','31'],['Indigo','Black']],
  ['tommy-oxford-shirt','Tommy Hilfiger','Essential Oxford Shirt','men','Shirts','Oxford Shirts',5999,7999,'photo-1596755094514-f87e34085b2c','2026-11-06',['S','M','L','XL'],['White','Blue','Pink']],
  ['fabindia-embroidered-dupatta','Fabindia','Embroidered Cotton Dupatta','women','Accessories','Scarves',2299,2999,'photo-1606760227091-3dd870d97f1d','2026-11-05',['One size'],['Indigo','Rust','Ivory']],
];

const featuredIds = new Set(['nike-club-tee','adidas-samba-og','levis-denim-trucker','hm-satin-dress','zara-wide-leg','new-balance-574','zara-wrap-dress','gucci-horsebit-loafer']);
const bestSellerIds = new Set(['nike-club-tee','adidas-samba-og','puma-essentials-tee','levis-501-original','hm-satin-dress','new-balance-574','uniqlo-oxford-shirt','zara-wide-leg','puma-mayze-sneakers']);
const trendingIds = new Set(['nike-club-tee','adidas-samba-og','zara-ribbed-top','levis-denim-trucker','hm-satin-dress','zara-wrap-dress','new-balance-574','puma-mayze-sneakers']);

export const products = rows.map((row, index) => {
  const [id, brand, name, gender, category, subcategory, price, originalPrice, photo, createdAt, availableSizes, availableColors, featuredOverride, bestSellerOverride, customTags = []] = row;
  const discountPercentage = Math.round(((originalPrice - price) / originalPrice) * 100);
  const isNew = new Date(`${createdAt}T00:00:00.000Z`).getTime() >= Date.now() - NEW_ARRIVAL_WINDOW_MS;
  const isSale = discountPercentage >= 18;
  const isFeatured = featuredOverride ?? featuredIds.has(id);
  const isBestSeller = bestSellerOverride ?? bestSellerIds.has(id);
  const collectionTags = [
    ...(category === 'T-Shirts' || category === 'Tops' || category === 'Shirts' || category === 'Jeans' || category === 'Trousers' ? ['Minimal Essentials'] : []),
    ...(category === 'Sneakers' || category === 'Jackets' || category === 'Jeans' || category === 'T-Shirts' || category === 'Bags' ? ['Urban Streetwear'] : []),
    ...(['Ralph Lauren', 'Tommy Hilfiger', 'Calvin Klein', 'Massimo Dutti', 'Armani'].includes(brand) || ['Shirts', 'Trousers', 'Watches', 'Dresses'].includes(category) && price >= 4000 ? ['Old Money Aesthetic'] : []),
    ...(!['Ethnic Wear', 'Jewellery'].includes(category) ? ['Everyday Casual'] : []),
    ...(['Shirts', 'Trousers', 'Watches', 'Bags', 'Jackets'].includes(category) ? ['Office Edit'] : []),
    ...(['T-Shirts', 'Tops', 'Jeans', 'Sneakers', 'Footwear', 'Bags', 'Accessories'].includes(category) ? ['Weekend Fits'] : []),
    ...(['Jackets'].includes(category) || ['Sweaters', 'Knitwear', 'Knit Tops'].includes(subcategory) ? ['Winter Collection'] : []),
    ...(['Ethnic Wear', 'Dresses', 'Jewellery'].includes(category) ? ['Festive Edit'] : []),
    gender === 'men' ? 'The Menswear Edit' : 'The Womenswear Edit',
    category === 'Sneakers' || category === 'Footwear' ? 'Street Essentials' : 'Everyday Icons',
    ...(isNew ? ['New Season'] : []),
    ...(isSale ? ['The Sale Edit'] : []),
    ...(isFeatured ? ['Featured Edit'] : []),
    ...(isBestSeller ? ['Best Sellers'] : []),
    ...(trendingIds.has(id) ? ['Trending Now'] : []),
    ...customTags,
  ];
  return {
    id, name, brand, gender, category, subcategory, price, originalPrice,
    discountPercentage,
    images: [imageUrl(photo)],
    description: `${name} by ${brand}. A considered ${subcategory.toLowerCase()} piece made for modern wardrobes. Demo catalogue information is illustrative and not verified product, stock, price, or rating information.`,
    availableSizes, availableColors,
    stock: 4 + ((index * 7) % 26),
    rating: Number((3.9 + ((index * 7) % 11) / 10).toFixed(1)),
    reviewCount: 12 + ((index * 37) % 480),
    isNew, isSale, isFeatured, isBestSeller,
    collectionTags: [...new Set(collectionTags)],
    createdAt: `${createdAt}T10:00:00.000Z`,
  };
});

export const formatPrice = (price) => `₹${new Intl.NumberFormat('en-IN').format(price)}`;
