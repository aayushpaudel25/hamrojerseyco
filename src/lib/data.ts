// ============================================================================
// HAMRO JERSEY CO. — Complete Mock Data
// All prices in NPR (Rs.)
// ============================================================================

export interface Product {
  id: string;
  name: string;
  club: string;
  clubSlug: string;
  type: 'home' | 'away' | 'third' | 'goalkeeper' | 'retro';
  season: string;
  price: number;
  originalPrice?: number;
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  badge: string | null;
  rating: number;
  reviewCount: number;
  printingOptions: string[];
  images: string[];
}

export interface Club {
  slug: string;
  name: string;
  shortName: string;
  motto: string;
  founded: string;
  league: string;
  stadium: string;
  manager: string;
  titles: string;
  description: string;
  history: string;
  kitCount: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

// ============================================================================
// CLUBS
// ============================================================================
export const clubs: Club[] = [
  {
    slug: 'barcelona',
    name: 'FC Barcelona',
    shortName: 'Barcelona',
    motto: 'Més Que Un Club',
    founded: '1899',
    league: 'La Liga',
    stadium: 'Spotify Camp Nou',
    manager: 'Hansi Flick',
    titles: '27 La Liga, 5 UCL',
    description: 'One of the most successful clubs in the world. Known for their iconic Blaugrana colors and tiki-taka style of play.',
    history: 'Founded in 1899 by a group of Swiss, Catalan, German, and British footballers led by Joan Gamper, FC Barcelona has grown to become more than just a football club. The Blaugrana identity represents Catalan culture and pride. From the legendary Johan Cruyff era to the golden generation of Messi, Xavi, and Iniesta, Barcelona has always prioritized beautiful, attacking football.',
    kitCount: 8,
  },
  {
    slug: 'real-madrid',
    name: 'Real Madrid CF',
    shortName: 'Real Madrid',
    motto: 'Hala Madrid Y Nada Más',
    founded: '1902',
    league: 'La Liga',
    stadium: 'Santiago Bernabéu',
    manager: 'Carlo Ancelotti',
    titles: '36 La Liga, 15 UCL',
    description: 'The most decorated club in European football history. Known for their galácticos philosophy and white heritage.',
    history: 'Real Madrid was founded in 1902 and has since become the most successful club in Champions League history. Known for assembling galáctico squads featuring the biggest names in world football, Los Blancos have won a record 15 European Cups. The Santiago Bernabéu has witnessed legends from Di Stéfano to Cristiano Ronaldo grace its pitch.',
    kitCount: 7,
  },
  {
    slug: 'psg',
    name: 'Paris Saint-Germain',
    shortName: 'PSG',
    motto: "Ici C'est Paris",
    founded: '1970',
    league: 'Ligue 1',
    stadium: 'Parc des Princes',
    manager: 'Luis Enrique',
    titles: '12 Ligue 1',
    description: 'The jewel of Parisian football. A club that blends the worlds of sport, fashion, and luxury lifestyle.',
    history: 'Founded in 1970, PSG has transformed into one of the most glamorous clubs in world football. With the backing of Qatar Sports Investments since 2011, the club has attracted global superstars and built a brand that transcends sport. Their partnership with Jordan Brand symbolizes their position at the intersection of football and culture.',
    kitCount: 6,
  },
  {
    slug: 'arsenal',
    name: 'Arsenal FC',
    shortName: 'Arsenal',
    motto: 'Victoria Concordia Crescit',
    founded: '1886',
    league: 'Premier League',
    stadium: 'Emirates Stadium',
    manager: 'Mikel Arteta',
    titles: '13 Premier League',
    description: 'The Gunners. Pioneers of English football with a rich heritage of innovation and style.',
    history: 'Arsenal was founded in 1886 in Woolwich, south-east London, before moving to Highbury in 1913 and then to the Emirates Stadium in 2006. Under legendary manager Arsène Wenger, the club revolutionized English football with a continental approach, culminating in the Invincibles season of 2003-04 when they went the entire league campaign unbeaten.',
    kitCount: 7,
  },
  {
    slug: 'man-united',
    name: 'Manchester United',
    shortName: 'Man United',
    motto: 'Glory Glory Man United',
    founded: '1878',
    league: 'Premier League',
    stadium: 'Old Trafford',
    manager: 'Ruben Amorim',
    titles: '20 Premier League, 3 UCL',
    description: 'The Theatre of Dreams. One of the most followed football clubs on the planet.',
    history: 'Manchester United, founded as Newton Heath LYR Football Club in 1878, has become one of the most iconic sports brands globally. Under Sir Alex Ferguson, the club dominated English football for over two decades, winning 13 Premier League titles and 2 Champions League trophies. The legacy of the Busby Babes and the Class of 92 continues to inspire.',
    kitCount: 7,
  },
  {
    slug: 'man-city',
    name: 'Manchester City',
    shortName: 'Man City',
    motto: 'City Till I Die',
    founded: '1880',
    league: 'Premier League',
    stadium: 'Etihad Stadium',
    manager: 'Pep Guardiola',
    titles: '10 Premier League, 1 UCL',
    description: 'The sky blues. Architects of modern football under Pep Guardiola.',
    history: 'Manchester City was founded in 1880 as St. Mark\'s before becoming Manchester City in 1894. The club\'s transformation began with the acquisition by the Abu Dhabi United Group in 2008. Under Pep Guardiola\'s management since 2016, City has redefined English football with their possession-based style, winning multiple Premier League titles and their first-ever Champions League in 2023.',
    kitCount: 6,
  },
];

// ============================================================================
// PRODUCTS
// ============================================================================
export const products: Product[] = [
  // BARCELONA
  {
    id: 'barca-home-2425',
    name: 'Barcelona Home Kit 2024/25',
    club: 'FC Barcelona',
    clubSlug: 'barcelona',
    type: 'home',
    season: '2024/25',
    price: 2499,
    originalPrice: 2999,
    description: 'The iconic Blaugrana stripes return in a bold new design. This home kit features the classic blue and garnet vertical stripes with a modern twist, celebrating Barcelona\'s rich heritage.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester. Engineered mesh for enhanced breathability.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue/Red'],
    inStock: true,
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 124,
    printingOptions: ['No Print', 'Custom Name', 'Lewandowski #9', 'Pedri #8', 'Gavi #6', 'Raphinha #11', 'Lamine Yamal #19'],
    images: ['/jerseys/barca-home-front.png', '/jerseys/barca-home-back.png', '/jerseys/barca-home-detail.png'],
  },
  {
    id: 'barca-away-2425',
    name: 'Barcelona Away Kit 2024/25',
    club: 'FC Barcelona',
    clubSlug: 'barcelona',
    type: 'away',
    season: '2024/25',
    price: 2499,
    description: 'A striking yellow away kit with geometric patterns inspired by the Catalan flag. Perfect for making a statement on the road.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow/Navy'],
    inStock: true,
    badge: 'New',
    rating: 4.6,
    reviewCount: 87,
    printingOptions: ['No Print', 'Custom Name', 'Lewandowski #9', 'Pedri #8'],
    images: ['/jerseys/barca-away-front.png'],
  },
  {
    id: 'barca-third-2425',
    name: 'Barcelona Third Kit 2024/25',
    club: 'FC Barcelona',
    clubSlug: 'barcelona',
    type: 'third',
    season: '2024/25',
    price: 2699,
    description: 'An elegant green and teal third kit with subtle geometric patterns. Inspired by the Eixample district of Barcelona.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Teal/Green'],
    inStock: true,
    badge: null,
    rating: 4.7,
    reviewCount: 56,
    printingOptions: ['No Print', 'Custom Name', 'Lewandowski #9'],
    images: ['/jerseys/barca-third-front.png'],
  },
  {
    id: 'barca-gk-2425',
    name: 'Barcelona Goalkeeper Kit 2024/25',
    club: 'FC Barcelona',
    clubSlug: 'barcelona',
    type: 'goalkeeper',
    season: '2024/25',
    price: 2299,
    description: 'Stand out between the posts with this vibrant goalkeeper kit featuring padded elbow protection.',
    fabric: 'Dri-FIT technology with padded elbow sections.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Volt/Black'],
    inStock: true,
    badge: null,
    rating: 4.5,
    reviewCount: 23,
    printingOptions: ['No Print', 'Custom Name', 'Ter Stegen #1'],
    images: ['/jerseys/barca-gk-front.png'],
  },
  // REAL MADRID
  {
    id: 'madrid-home-2425',
    name: 'Real Madrid Home Kit 2024/25',
    club: 'Real Madrid CF',
    clubSlug: 'real-madrid',
    type: 'home',
    season: '2024/25',
    price: 2499,
    originalPrice: 2999,
    description: 'The classic all-white Real Madrid home kit. Clean, elegant, and unmistakable. A symbol of footballing royalty.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White/Gold'],
    inStock: true,
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 203,
    printingOptions: ['No Print', 'Custom Name', 'Bellingham #5', 'Vinícius Jr #7', 'Modric #10', 'Rodrygo #11', 'Mbappé #9'],
    images: ['/jerseys/madrid-home-front.png'],
  },
  {
    id: 'madrid-away-2425',
    name: 'Real Madrid Away Kit 2024/25',
    club: 'Real Madrid CF',
    clubSlug: 'real-madrid',
    type: 'away',
    season: '2024/25',
    price: 2499,
    description: 'A sleek navy and orange away kit that makes a powerful visual statement on opposition turf.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy/Orange'],
    inStock: true,
    badge: 'New',
    rating: 4.7,
    reviewCount: 145,
    printingOptions: ['No Print', 'Custom Name', 'Bellingham #5', 'Vinícius Jr #7', 'Mbappé #9'],
    images: ['/jerseys/madrid-away-front.png'],
  },
  {
    id: 'madrid-third-2425',
    name: 'Real Madrid Third Kit 2024/25',
    club: 'Real Madrid CF',
    clubSlug: 'real-madrid',
    type: 'third',
    season: '2024/25',
    price: 2699,
    description: 'An all-black third kit with gold accents. Premium and luxurious, worthy of the kings of Europe.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black/Gold'],
    inStock: true,
    badge: null,
    rating: 4.8,
    reviewCount: 98,
    printingOptions: ['No Print', 'Custom Name', 'Bellingham #5', 'Mbappé #9'],
    images: ['/jerseys/madrid-third-front.png'],
  },
  // PSG
  {
    id: 'psg-home-2425',
    name: 'PSG Home Kit 2024/25',
    club: 'Paris Saint-Germain',
    clubSlug: 'psg',
    type: 'home',
    season: '2024/25',
    price: 2699,
    description: 'The iconic Parisian dark navy with the legendary red stripe. Where luxury meets football.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy/Red'],
    inStock: true,
    badge: 'Best Seller',
    rating: 4.7,
    reviewCount: 167,
    printingOptions: ['No Print', 'Custom Name', 'Dembélé #10', 'Marquinhos #5'],
    images: ['/jerseys/psg-home-front.png'],
  },
  {
    id: 'psg-away-2425',
    name: 'PSG Away Kit 2024/25',
    club: 'Paris Saint-Germain',
    clubSlug: 'psg',
    type: 'away',
    season: '2024/25',
    price: 2699,
    description: 'A clean white away kit with subtle Parisian details. Elegance personified.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White/Navy'],
    inStock: true,
    badge: null,
    rating: 4.6,
    reviewCount: 89,
    printingOptions: ['No Print', 'Custom Name', 'Dembélé #10'],
    images: ['/jerseys/psg-away-front.png'],
  },
  // ARSENAL
  {
    id: 'arsenal-home-2425',
    name: 'Arsenal Home Kit 2024/25',
    club: 'Arsenal FC',
    clubSlug: 'arsenal',
    type: 'home',
    season: '2024/25',
    price: 2499,
    originalPrice: 2999,
    description: 'The famous red and white of Arsenal. Classic cannon badge, modern performance technology.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Red/White'],
    inStock: true,
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 178,
    printingOptions: ['No Print', 'Custom Name', 'Saka #7', 'Ødegaard #8', 'Rice #41', 'Saliba #2'],
    images: ['/jerseys/arsenal-home-front.png'],
  },
  {
    id: 'arsenal-away-2425',
    name: 'Arsenal Away Kit 2024/25',
    club: 'Arsenal FC',
    clubSlug: 'arsenal',
    type: 'away',
    season: '2024/25',
    price: 2499,
    description: 'A bold yellow and navy away kit that channels the spirit of the legendary Bruised Banana.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow/Navy'],
    inStock: true,
    badge: 'New',
    rating: 4.7,
    reviewCount: 112,
    printingOptions: ['No Print', 'Custom Name', 'Saka #7', 'Ødegaard #8'],
    images: ['/jerseys/arsenal-away-front.png'],
  },
  // MAN UNITED
  {
    id: 'manu-home-2425',
    name: 'Man United Home Kit 2024/25',
    club: 'Manchester United',
    clubSlug: 'man-united',
    type: 'home',
    season: '2024/25',
    price: 2499,
    description: 'The devil\'s red. Old Trafford\'s colours in a modern silhouette. Theatre of Dreams energy.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Red/Black'],
    inStock: true,
    badge: 'Best Seller',
    rating: 4.6,
    reviewCount: 156,
    printingOptions: ['No Print', 'Custom Name', 'Rashford #10', 'Fernandes #8', 'Hojlund #11', 'Garnacho #17'],
    images: ['/jerseys/manu-home-front.png'],
  },
  {
    id: 'manu-away-2425',
    name: 'Man United Away Kit 2024/25',
    club: 'Manchester United',
    clubSlug: 'man-united',
    type: 'away',
    season: '2024/25',
    price: 2499,
    description: 'A striking white away kit with red accents. Clean and powerful.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White/Red'],
    inStock: true,
    badge: null,
    rating: 4.5,
    reviewCount: 98,
    printingOptions: ['No Print', 'Custom Name', 'Rashford #10', 'Fernandes #8'],
    images: ['/jerseys/manu-away-front.png'],
  },
  // MAN CITY
  {
    id: 'city-home-2425',
    name: 'Man City Home Kit 2024/25',
    club: 'Manchester City',
    clubSlug: 'man-city',
    type: 'home',
    season: '2024/25',
    price: 2499,
    originalPrice: 2999,
    description: 'Sky blue perfection. The champions\' kit, engineered for the beautiful game.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Sky Blue/White'],
    inStock: true,
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 189,
    printingOptions: ['No Print', 'Custom Name', 'Haaland #9', 'De Bruyne #17', 'Foden #47', 'Grealish #10'],
    images: ['/jerseys/city-home-front.png'],
  },
  {
    id: 'city-away-2425',
    name: 'Man City Away Kit 2024/25',
    club: 'Manchester City',
    clubSlug: 'man-city',
    type: 'away',
    season: '2024/25',
    price: 2499,
    description: 'A maroon and navy away kit with a sophisticated tonal pattern.',
    fabric: 'Dri-FIT ADV technology, 100% recycled polyester.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Maroon/Navy'],
    inStock: true,
    badge: 'New',
    rating: 4.6,
    reviewCount: 76,
    printingOptions: ['No Print', 'Custom Name', 'Haaland #9', 'De Bruyne #17'],
    images: ['/jerseys/city-away-front.png'],
  },
  // RETRO
  {
    id: 'retro-barca-92',
    name: 'Barcelona Retro 1992',
    club: 'Retro Collection',
    clubSlug: 'retro',
    type: 'retro',
    season: '1991/92',
    price: 2999,
    description: 'The legendary Wembley 1992 kit. The shirt that started the Dream Team era under Johan Cruyff.',
    fabric: 'Premium cotton blend with retro finish. Woven badge.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue/Red'],
    inStock: true,
    badge: 'Classic',
    rating: 4.9,
    reviewCount: 67,
    printingOptions: ['No Print', 'Custom Name', 'Stoichkov #8', 'Koeman #4'],
    images: ['/jerseys/retro-barca-92.png'],
  },
  {
    id: 'retro-milan-0607',
    name: 'AC Milan Retro 2006/07',
    club: 'Retro Collection',
    clubSlug: 'retro',
    type: 'retro',
    season: '2006/07',
    price: 2999,
    description: 'The famous red and black stripes worn during AC Milan\'s Champions League triumph in Athens.',
    fabric: 'Premium cotton blend with retro finish. Woven badge.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Red/Black'],
    inStock: true,
    badge: 'Classic',
    rating: 4.9,
    reviewCount: 89,
    printingOptions: ['No Print', 'Custom Name', 'Kaká #22', 'Maldini #3', 'Inzaghi #9'],
    images: ['/jerseys/retro-milan-07.png'],
  },
  {
    id: 'retro-brazil-02',
    name: 'Brazil Retro 2002',
    club: 'Retro Collection',
    clubSlug: 'retro',
    type: 'retro',
    season: '2002',
    price: 3299,
    description: 'The iconic Canarinha worn by Ronaldo, Ronaldinho, and Rivaldo in the 2002 World Cup triumph.',
    fabric: 'Premium cotton blend with retro finish. Woven badge.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow/Green'],
    inStock: true,
    badge: 'Limited',
    rating: 5.0,
    reviewCount: 134,
    printingOptions: ['No Print', 'Custom Name', 'Ronaldo #9', 'Ronaldinho #11', 'Rivaldo #10'],
    images: ['/jerseys/retro-brazil-02.png'],
  },
  {
    id: 'retro-argentina-86',
    name: 'Argentina Retro 1986',
    club: 'Retro Collection',
    clubSlug: 'retro',
    type: 'retro',
    season: '1986',
    price: 3499,
    originalPrice: 3999,
    description: 'The Hand of God. The Goal of the Century. Diego Maradona\'s legendary World Cup kit.',
    fabric: 'Premium cotton blend with retro finish. Woven badge.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sky Blue/White'],
    inStock: true,
    badge: 'Limited',
    rating: 5.0,
    reviewCount: 201,
    printingOptions: ['No Print', 'Custom Name', 'Maradona #10'],
    images: ['/jerseys/retro-argentina-86.png'],
  },
];

// ============================================================================
// REVIEWS
// ============================================================================
export const reviews: Review[] = [
  { id: 'r1', productId: 'barca-home-2425', author: 'Sagar K.', rating: 5, date: '2025-01-15', comment: 'Absolutely stunning jersey! The quality is incredible for the price. Fits perfectly.', verified: true },
  { id: 'r2', productId: 'barca-home-2425', author: 'Priya S.', rating: 5, date: '2025-01-10', comment: 'My favorite kit this season. The colors are so vibrant in person. Fast delivery to Kathmandu!', verified: true },
  { id: 'r3', productId: 'barca-home-2425', author: 'Rohan T.', rating: 4, date: '2024-12-28', comment: 'Great jersey, the printing is clean. Took 4 days to deliver which was a bit long.', verified: true },
  { id: 'r4', productId: 'madrid-home-2425', author: 'Aarya M.', rating: 5, date: '2025-01-20', comment: 'Hala Madrid! The white is so clean and premium feeling. Gold accents are 🔥', verified: true },
  { id: 'r5', productId: 'madrid-home-2425', author: 'Bikash L.', rating: 5, date: '2025-01-18', comment: 'Got the Bellingham print. Looks absolutely class. Highly recommend Hamro Jersey Co!', verified: true },
  { id: 'r6', productId: 'arsenal-home-2425', author: 'Anish G.', rating: 5, date: '2025-01-12', comment: 'COYG! Best jersey store in Nepal. Authentic quality at amazing prices.', verified: true },
  { id: 'r7', productId: 'psg-home-2425', author: 'Nisha P.', rating: 4, date: '2025-01-08', comment: 'Beautiful design, fits true to size. The navy color is gorgeous.', verified: true },
  { id: 'r8', productId: 'retro-argentina-86', author: 'Dipesh R.', rating: 5, date: '2024-12-15', comment: 'A piece of football history. The cotton quality is premium and the print is flawless.', verified: true },
  { id: 'r9', productId: 'city-home-2425', author: 'Kushal B.', rating: 5, date: '2025-01-22', comment: 'Champions kit! Love the sky blue. Hamro Jersey Co always delivers quality.', verified: true },
  { id: 'r10', productId: 'manu-home-2425', author: 'Rajan S.', rating: 4, date: '2025-01-05', comment: 'Red devils kit looks amazing. Great eSewa payment experience, so convenient!', verified: true },
];

// ============================================================================
// NEPAL LOCATION DATA
// ============================================================================
export const provinces = [
  'Koshi Pradesh',
  'Madhesh Pradesh',
  'Bagmati Pradesh',
  'Gandaki Pradesh',
  'Lumbini Pradesh',
  'Karnali Pradesh',
  'Sudurpashchim Pradesh',
];

export const districts: Record<string, string[]> = {
  'Bagmati Pradesh': ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Kavrepalanchok', 'Sindhupalchok', 'Nuwakot', 'Rasuwa', 'Dhading', 'Makwanpur', 'Chitwan', 'Ramechhap', 'Dolakha', 'Sindhuli'],
  'Gandaki Pradesh': ['Kaski', 'Lamjung', 'Tanahu', 'Syangja', 'Gorkha', 'Nawalpur', 'Parbat', 'Baglung', 'Myagdi', 'Mustang', 'Manang'],
  'Koshi Pradesh': ['Morang', 'Sunsari', 'Jhapa', 'Ilam', 'Panchthar', 'Taplejung', 'Dhankuta', 'Terhathum', 'Sankhuwasabha', 'Bhojpur', 'Solukhumbu', 'Okhaldhunga', 'Khotang', 'Udayapur'],
  'Madhesh Pradesh': ['Parsa', 'Bara', 'Rautahat', 'Sarlahi', 'Mahottari', 'Dhanusha', 'Siraha', 'Saptari'],
  'Lumbini Pradesh': ['Rupandehi', 'Kapilvastu', 'Palpa', 'Nawalparasi West', 'Gulmi', 'Arghakhanchi', 'Dang', 'Banke', 'Bardiya', 'Pyuthan', 'Rolpa', 'Rukum East'],
  'Karnali Pradesh': ['Surkhet', 'Dailekh', 'Jajarkot', 'Salyan', 'Rukum West', 'Dolpa', 'Jumla', 'Kalikot', 'Mugu', 'Humla'],
  'Sudurpashchim Pradesh': ['Kailali', 'Kanchanpur', 'Doti', 'Achham', 'Bajhang', 'Bajura', 'Dadeldhura', 'Baitadi', 'Darchula'],
};

// ============================================================================
// HELPERS
// ============================================================================
export function getProductsByClub(clubSlug: string): Product[] {
  if (clubSlug === 'retro') {
    return products.filter(p => p.type === 'retro');
  }
  return products.filter(p => p.clubSlug === clubSlug);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getReviewsByProduct(productId: string): Review[] {
  return reviews.filter(r => r.productId === productId);
}

export function getClubBySlug(slug: string): Club | undefined {
  return clubs.find(c => c.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.badge === 'Best Seller').slice(0, 6);
}

export function getNewArrivals(): Product[] {
  return products.filter(p => p.badge === 'New' || p.badge === 'Best Seller').slice(0, 8);
}

export function getRetroProducts(): Product[] {
  return products.filter(p => p.type === 'retro');
}

export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString('en-NP')}`;
}
