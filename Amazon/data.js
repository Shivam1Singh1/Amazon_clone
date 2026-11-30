// data.js - the product catalogue, shared by every page via window.CATALOG

(function () {
    'use strict';

    var PRODUCTS = [
        {
            id: 'bengoo-g9000',
            title: 'BENGOO G9000 Stereo Gaming Headset for PS4 PC Xbox One PS5 Controller, Noise Cancelling Over Ear Headphones with Mic, LED Light, Bass Surround, Soft Memory Earmuffs (Blue)',
            brand: 'BENGOO',
            image: 'asset/product_img.jpg',
            alt: 'BENGOO G9000 blue and black over-ear gaming headset with boom microphone and LED-lit earcups',
            price: 25.99,
            listPrice: 39.99,
            rating: 4.3,
            ratingCount: 104325,
            category: 'Video Games',
            breadcrumb: ['Video Games', 'PC', 'Accessories', 'Headsets'],
            badge: '#1 Best Seller',
            badgeCategory: 'PC Game Headsets',
            boughtRecently: '10K+ bought in past month',
            primeOffer: 22.99,
            colors: ['Black', 'Green', 'Pink', 'Blue', 'Purple', 'Red'],
            selectedColor: 'Blue',
            seller: 'Bengoo Inc.',
            specs: {
                'Brand': 'BENGOO',
                'Model Name': 'G9000',
                'Color': 'Blue',
                'Form Factor': 'Over Ear',
                'Connectivity Technology': 'Wired'
            },
            bullets: [
                ['Multi-Platform Compatible', 'Supports PlayStation 4, New Xbox One, PC, Nintendo 3DS, Laptop, PSP, Tablet, iPad, Computer and Mobile Phone. An extra Microsoft Adapter (not included) is required for older Xbox One controllers.'],
                ['Surround Sound with Subwoofer', 'A high-precision 40mm magnetic neodymium driver delivers clear sound with strong bass, excellent ambient noise isolation and a vivid sound field.'],
                ['Noise Isolating Microphone', 'The integrated omnidirectional microphone picks up voices sensitively and removes background noise, keeping in-game communication clear. The flexible arm adjusts to any angle.'],
                ['Ergonomic Design', 'Protein over-ear pads and a multi-point headbeam reduce hearing fatigue and heat build-up, while glaring LED lights on the earcups set the gaming atmosphere.'],
                ['Easy Volume Control', 'An anti-winding braided USB cable carries a rotary volume dial and a microphone mute key. The 49-inch cable resists tangling.']
            ]
        },
        {
            id: 'ipad-9th-gen',
            title: 'Apple iPad (9th Generation): with A13 Bionic chip, 10.2-inch Retina Display, 64GB, Wi-Fi, 12MP front/8MP Back Camera, Touch ID, All-Day Battery Life - Space Gray',
            brand: 'Apple',
            image: 'asset/ipad_img.jpg',
            alt: 'Apple iPad 9th generation in Space Gray showing the lock screen',
            price: 249.00,
            listPrice: 329.00,
            rating: 4.8,
            ratingCount: 48120,
            category: 'Electronics',
            breadcrumb: ['Electronics', 'Computers & Tablets', 'Tablets'],
            badge: '#1 Best Seller',
            badgeCategory: 'Computer Tablets',
            boughtRecently: '20K+ bought in past month',
            colors: ['Space Gray', 'Silver'],
            selectedColor: 'Space Gray',
            seller: 'Amazon.com',
            specs: {
                'Brand': 'Apple',
                'Model Name': 'iPad (9th Generation)',
                'Style': 'Wi-Fi',
                'Size': '64GB',
                'Color': 'Space Gray'
            },
            bullets: [
                ['Brilliant 10.2-inch Retina display', 'True Tone adjusts the white balance to the light around you so text stays comfortable to read all day.'],
                ['A13 Bionic chip', 'The Neural Engine powers machine-learning features across apps while keeping all-day battery life.'],
                ['Center Stage', 'The 12MP Ultra Wide front camera keeps you in frame automatically during video calls.'],
                ['Works with Apple Pencil', 'Supports the 1st generation Apple Pencil and the Smart Keyboard for note-taking and writing.']
            ]
        },

        // ---------- Best sellers in Sports & Outdoors ----------
        {
            id: 'hothands-hand-warmers-40',
            title: 'HotHands Hand Warmers - Long Lasting Safe Natural Odorless Air Activated Warmers, 40 Pair Value Pack',
            brand: 'HotHands',
            image: 'asset/product1-1.jpg',
            alt: 'Open retail box of HotHands hand warmer packets',
            price: 22.99,
            listPrice: 29.99,
            rating: 4.7,
            ratingCount: 86410,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 1
        },
        {
            id: 'neoprene-dumbbells-10lb',
            title: 'Amazon Basics Neoprene Coated Dumbbell Hand Weight Pair, 10 Pounds, Blue',
            brand: 'Amazon Basics',
            image: 'asset/product1-2.jpg',
            alt: 'Pair of blue neoprene-coated 10 pound hex dumbbells',
            price: 26.99,
            listPrice: 32.99,
            rating: 4.8,
            ratingCount: 61238,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 2
        },
        {
            id: 'outdoormaster-ski-goggles',
            title: 'OutdoorMaster OTG Ski Goggles - Over Glasses Ski/Snowboard Goggles for Men, Women & Youth, 100% UV Protection',
            brand: 'OutdoorMaster',
            image: 'asset/product1-3.jpg',
            alt: 'Black OutdoorMaster ski goggles with a mirrored lens reflecting a snowy mountain',
            price: 29.99,
            listPrice: 39.99,
            rating: 4.6,
            ratingCount: 44902,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 3
        },
        {
            id: 'fire-blanket',
            title: 'Prepared Hero Emergency Fire Blanket - Fire Suppression Blanket for Kitchen, Home and Car, Fiberglass Fire Blanket',
            brand: 'Prepared Hero',
            image: 'asset/product1-4.jpg',
            alt: 'Red wall-mounted Prepared Hero fire blanket pouch beside the folded fiberglass blanket',
            price: 19.99,
            listPrice: 24.99,
            rating: 4.7,
            ratingCount: 58003,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 4
        },
        {
            id: 'hydro-flask-tumbler-40',
            title: 'Hydro Flask 40 oz All Around Travel Tumbler with Straw Lid, Stainless Steel Insulated Mug, Trillium',
            brand: 'Hydro Flask',
            image: 'asset/product1-5.jpg',
            alt: 'Pale pink Hydro Flask 40 ounce insulated travel tumbler with handle and straw lid',
            price: 44.95,
            listPrice: 49.95,
            rating: 4.8,
            ratingCount: 31774,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 5
        },
        {
            id: 'outdoormaster-helmet',
            title: 'OutdoorMaster Kelvin Ski Helmet - Snowboard Helmet for Men, Women & Youth with Removable Liner and Ear Pads',
            brand: 'OutdoorMaster',
            image: 'asset/product1-6.jpg',
            alt: 'Matte black OutdoorMaster Kelvin ski and snowboard helmet with fleece ear pads',
            price: 59.99,
            listPrice: 74.99,
            rating: 4.6,
            ratingCount: 27650,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 6
        },
        {
            id: 'hothands-combo-box',
            title: 'HotHands Hand & Toe Warmer Combo Box - Air Activated Long Lasting Natural Heat, Counter Display Box',
            brand: 'HotHands',
            image: 'asset/product1-7.jpg',
            alt: 'HotHands combination counter display box holding hand warmer and toe warmer packets',
            price: 24.99,
            listPrice: 31.99,
            rating: 4.7,
            ratingCount: 39118,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 7
        },
        {
            id: 'hothands-value-pack',
            title: 'HotHands Hand Warmer Value Pack - 10 Pairs per Bag, 2 Bags, Up to 10 Hours of Heat per Pair',
            brand: 'HotHands',
            image: 'asset/product1-8.jpg',
            alt: 'Two HotHands hand warmer value pack bags, each holding ten pairs',
            price: 18.99,
            listPrice: 23.99,
            rating: 4.7,
            ratingCount: 52486,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 8
        },
        {
            id: 'iron-flask-32',
            title: 'Iron Flask Sports Water Bottle - 32 oz, 3 Lids (Straw Lid), Leak Proof Vacuum Insulated Stainless Steel, Midnight Black',
            brand: 'Iron Flask',
            image: 'asset/product1-9.jpg',
            alt: 'Black Iron Flask 32 ounce insulated water bottle with its gift box and three interchangeable lids',
            price: 21.95,
            listPrice: 27.95,
            rating: 4.8,
            ratingCount: 74201,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 9
        },
        {
            id: 'hothands-toe-warmers',
            title: 'HotHands Toe Warmers with Adhesive - Ultra Thin Air Activated Warmers, Up to 8 Hours of Heat, 40 Pair Box',
            brand: 'HotHands',
            image: 'asset/product1-10.jpg',
            alt: 'Open box of HotHands adhesive toe warmer packets',
            price: 16.99,
            listPrice: 21.99,
            rating: 4.7,
            ratingCount: 33940,
            category: 'Sports & Outdoors',
            rail: 'bestsellers',
            rank: 10
        },

        // ---------- Deals under $25 ----------
        {
            id: 'thermal-bodysuits-4pk',
            title: "Simple Joys by Carter's Baby 4-Pack Long-Sleeve Thermal Bodysuits",
            brand: "Simple Joys by Carter's",
            image: 'asset/product2-1.jpg',
            alt: 'Four long-sleeve baby bodysuits in gray, teal stripe, navy and orange stripe, and heather navy',
            price: 14.49,
            listPrice: 19.95,
            rating: 4.7,
            ratingCount: 12480,
            category: 'Baby',
            rail: 'deals'
        },
        {
            id: 'rashguard-swim-set',
            title: "Simple Joys by Carter's Baby Boys' 2-Piece Rashguard and Swim Trunk Set",
            brand: "Simple Joys by Carter's",
            image: 'asset/product2-2.jpg',
            alt: 'Navy long-sleeve rashguard printed Sun Sea Surf with matching tropical-leaf swim trunks',
            price: 16.99,
            listPrice: 22.00,
            rating: 4.6,
            ratingCount: 5321,
            category: 'Baby',
            rail: 'deals'
        },
        {
            id: 'sleeper-gowns-3pk',
            title: "Simple Joys by Carter's Baby 3-Pack Cotton Sleeper Gowns",
            brand: "Simple Joys by Carter's",
            image: 'asset/product2-3.jpg',
            alt: 'Three baby sleeper gowns in mint stripe, heather gray and a white avocado print',
            price: 17.99,
            listPrice: 24.00,
            rating: 4.8,
            ratingCount: 9044,
            category: 'Baby',
            rail: 'deals'
        },
        {
            id: 'toddler-pajama-4pc',
            title: "Simple Joys by Carter's Toddler 4-Piece Loose-Fit Pajama Set",
            brand: "Simple Joys by Carter's",
            image: 'asset/product2-4.jpg',
            alt: 'Two toddler pajama sets, one with a dinosaur print and one with a midnight snack burger print',
            price: 19.99,
            listPrice: 26.00,
            rating: 4.7,
            ratingCount: 7715,
            category: 'Baby',
            rail: 'deals'
        },
        {
            id: 'thermal-tops-3pk',
            title: "Simple Joys by Carter's Baby 3-Pack Thermal Long-Sleeve Tops",
            brand: "Simple Joys by Carter's",
            image: 'asset/product2-5.jpg',
            alt: 'Three long-sleeve thermal baby tops in gray, mustard stripe and heather navy',
            price: 15.49,
            listPrice: 21.00,
            rating: 4.7,
            ratingCount: 6290,
            category: 'Baby',
            rail: 'deals'
        },
        {
            id: 'avatar-board-game',
            title: 'Avatar The Last Airbender: Crossroads of Destiny - Cooperative Adventure Board Game for 2-4 Players, Ages 10+',
            brand: 'Prospero Hall',
            image: 'asset/product2-6.jpg',
            alt: 'Avatar The Last Airbender Crossroads of Destiny board game box',
            price: 21.99,
            listPrice: 29.99,
            rating: 4.6,
            ratingCount: 3188,
            category: 'Toys & Games',
            rail: 'deals'
        },
        {
            id: 'footed-sleep-play-2pk',
            title: "Simple Joys by Carter's Baby 2-Pack Cotton Footed Sleep and Play",
            brand: "Simple Joys by Carter's",
            image: 'asset/product2-7.jpg',
            alt: 'Two footed baby sleepsuits, one charcoal with dinosaurs and one mint striped',
            price: 18.99,
            listPrice: 25.00,
            rating: 4.8,
            ratingCount: 14033,
            category: 'Baby',
            rail: 'deals'
        },
        {
            id: 'weekly-planner-2024',
            title: 'Meera Lee Patel 2024 Weekly Planner - Every Answer Is Inside You, Spiral-Bound Illustrated Planner',
            brand: 'Meera Lee Patel',
            image: 'asset/product2-8.jpg',
            alt: 'Illustrated spiral-bound weekly planner with a folk-art heart flower cover',
            price: 12.99,
            listPrice: 16.99,
            rating: 4.8,
            ratingCount: 2740,
            category: 'Office Products',
            rail: 'deals'
        },
        {
            id: 'hot-dots-numberblocks',
            title: 'Educational Insights Hot Dots Numberblocks 11-20 Activity Book with Interactive Pen, 100+ Learning Activities, Ages 5+',
            brand: 'Educational Insights',
            image: 'asset/product2-11.jpg',
            alt: 'Hot Dots Numberblocks activity book open beside its yellow interactive pen',
            price: 22.99,
            listPrice: 29.99,
            rating: 4.7,
            ratingCount: 4106,
            category: 'Toys & Games',
            rail: 'deals'
        },
        {
            id: 'snug-fit-pajama-5pc',
            title: "Simple Joys by Carter's Toddler 5-Piece Snug-Fit Cotton Pajama Set",
            brand: "Simple Joys by Carter's",
            image: 'asset/product2-12.jpg',
            alt: 'Five-piece toddler pajama set with dinosaur, robot and monster prints',
            price: 23.99,
            listPrice: 31.00,
            rating: 4.7,
            ratingCount: 8512,
            category: 'Baby',
            rail: 'deals'
        }
    ];

    // Detail copy for the rail products, kept apart so the rows above stay scannable
    var DETAILS = {
        'hothands-hand-warmers-40': {
            specs: { 'Brand': 'HotHands', 'Item Form': 'Packet', 'Quantity': '40 pairs', 'Heat Duration': 'Up to 10 hours', 'Activation': 'Air activated' },
            bullets: [
                ['Air activated', 'Open the packet, shake to start - no flame, batteries or charging required.'],
                ['Up to 10 hours per pair', 'Odourless, natural heat suited to skiing, hunting and long days outdoors.'],
                ['Value box of 40 pairs', 'Single-use warmers shipped in a counter-ready display box.']
            ]
        },
        'neoprene-dumbbells-10lb': {
            specs: { 'Brand': 'Amazon Basics', 'Weight': '10 pounds each', 'Material': 'Neoprene-coated cast iron', 'Color': 'Blue', 'Shape': 'Hexagonal' },
            bullets: [
                ['Sold as a pair', 'Two 10 lb dumbbells with the weight molded into each head.'],
                ['Neoprene coating', 'A soft outer layer gives a secure grip and protects flooring.'],
                ['Hexagonal heads', 'Flat sides stop the weights rolling away between sets.']
            ]
        },
        'outdoormaster-ski-goggles': {
            specs: { 'Brand': 'OutdoorMaster', 'Lens Type': 'Mirrored, anti-fog', 'Fit': 'Over-the-glasses (OTG)', 'UV Protection': '100% UV400', 'Frame Color': 'Black' },
            bullets: [
                ['Fits over glasses', 'The OTG frame is cut to clear most prescription eyewear.'],
                ['100% UV400 protection', 'A mirrored dual-layer lens cuts glare off snow.'],
                ['Vented frame', 'Top and bottom vents move air across the lens to limit fogging.']
            ]
        },
        'fire-blanket': {
            specs: { 'Brand': 'Prepared Hero', 'Material': 'Fiberglass', 'Mounting': 'Wall-hanging pouch', 'Reusable': 'Single use per fire' },
            bullets: [
                ['Pull-tab release', 'Two tapes drop the blanket out of its pouch in one motion.'],
                ['Fiberglass construction', 'Smothers small kitchen, grill and vehicle fires by cutting off oxygen.'],
                ['Wall mountable', 'The pouch has an eyelet so it can hang within reach of the stove.']
            ]
        },
        'hydro-flask-tumbler-40': {
            specs: { 'Brand': 'Hydro Flask', 'Capacity': '40 ounces', 'Material': 'Stainless steel', 'Lid Type': 'Press-in straw lid', 'Color': 'Trillium' },
            bullets: [
                ['40 oz with a carry handle', 'Sized for a full day and shaped to fit a standard car cup holder.'],
                ['Press-in straw lid', 'The lid and straw are color-matched to the powder-coated body.'],
                ['Stainless steel body', 'Double-wall construction with a powder coat that resists slipping.']
            ]
        },
        'outdoormaster-helmet': {
            specs: { 'Brand': 'OutdoorMaster', 'Model Name': 'Kelvin', 'Color': 'Matte black', 'Liner': 'Removable fleece', 'Ear Pads': 'Removable' },
            bullets: [
                ['Removable liner and ear pads', 'Strip the helmet back for spring riding or wash the fleece between seasons.'],
                ['Adjustable dial fit', 'A rear dial tunes the fit without taking the helmet off.'],
                ['Vented shell', 'Shell vents let heat out on the climb and the traverse.']
            ]
        },
        'hothands-combo-box': {
            specs: { 'Brand': 'HotHands', 'Contents': 'Hand warmers and toe warmers', 'Heat Duration': 'Up to 10 hours (hand), 8 hours (toe)', 'Activation': 'Air activated' },
            bullets: [
                ['Hand and toe warmers together', 'One display box carries both packet types.'],
                ['Air activated', 'No flame or batteries - exposure to air starts the reaction.'],
                ['Adhesive toe packets', 'The toe warmers stick to the outside of a sock and stay put.']
            ]
        },
        'hothands-value-pack': {
            specs: { 'Brand': 'HotHands', 'Quantity': '2 bags of 10 pairs', 'Heat Duration': 'Up to 10 hours per pair', 'Activation': 'Air activated' },
            bullets: [
                ['20 pairs in total', 'Two resealable value bags, ten pairs in each.'],
                ['Up to 10 hours of heat', 'Safe, odorless warmth from a single-use packet.'],
                ['Pocket sized', 'Slim enough for a glove, jacket pocket or kit bag.']
            ]
        },
        'iron-flask-32': {
            specs: { 'Brand': 'Iron Flask', 'Capacity': '32 ounces', 'Material': 'Stainless steel', 'Lids Included': '3 (straw, flip, carabiner)', 'Color': 'Midnight Black' },
            bullets: [
                ['Three lids in the box', 'A straw lid, a flip lid and a carabiner lid all share the same thread.'],
                ['Leak-proof seal', 'Each lid seals against the wide mouth for a bag-safe close.'],
                ['Vacuum insulated', 'Double-wall stainless steel with a matte powder-coated finish.']
            ]
        },
        'hothands-toe-warmers': {
            specs: { 'Brand': 'HotHands', 'Item Form': 'Adhesive packet', 'Quantity': '40 pairs', 'Heat Duration': 'Up to 8 hours', 'Features': 'Odour absorbing' },
            bullets: [
                ['Adhesive backing', 'Sticks to the outside of a sock so the warmer stays under the toes.'],
                ['Ultra thin', 'Thin enough to wear inside ski, work or hiking boots.'],
                ['Activated charcoal', 'The packets absorb odor as well as giving off heat.']
            ]
        },
        'thermal-bodysuits-4pk': {
            specs: { 'Brand': "Simple Joys by Carter's", 'Quantity': '4 bodysuits', 'Material': 'Cotton-blend thermal knit', 'Sleeve': 'Long sleeve', 'Closure': 'Snap bottom' },
            bullets: [
                ['Four bodysuits per pack', 'Solid gray, heather navy and two striped designs.'],
                ['Thermal waffle knit', 'A textured knit that layers under a sweater or sleeps on its own.'],
                ['Snap closure', 'Bottom snaps and an expandable shoulder make changes quick.']
            ]
        },
        'rashguard-swim-set': {
            specs: { 'Brand': "Simple Joys by Carter's", 'Pieces': '2', 'Sleeve': 'Long sleeve', 'Color': 'Navy with tropical print', 'Care': 'Machine washable' },
            bullets: [
                ['Two-piece swim set', 'A long-sleeve rashguard with matching printed swim trunks.'],
                ['Long-sleeve coverage', 'The rashguard covers the arms and shoulders in the water.'],
                ['Elastic waist trunks', 'A drawstring-look elastic waist keeps the trunks in place.']
            ]
        },
        'sleeper-gowns-3pk': {
            specs: { 'Brand': "Simple Joys by Carter's", 'Quantity': '3 gowns', 'Material': 'Cotton blend', 'Closure': 'Elastic hem', 'Care': 'Machine washable' },
            bullets: [
                ['Three gowns per pack', 'Mint stripe, heather gray and a printed white gown.'],
                ['Elastic hem', 'An open gown hem makes night-time changes faster than snaps.'],
                ['Soft cotton blend', 'Cut loose for sleep, with fold-over cuffs on the sleeves.']
            ]
        },
        'toddler-pajama-4pc': {
            specs: { 'Brand': "Simple Joys by Carter's", 'Pieces': '4', 'Fit': 'Loose fit', 'Material': 'Polyester', 'Care': 'Machine washable' },
            bullets: [
                ['Two full sets', 'Four pieces make up two complete short-sleeve pajama sets.'],
                ['Loose fit', 'Flame-resistant polyester cut with room to move.'],
                ['Printed tops and bottoms', 'Dinosaur and midnight-snack graphics across both sets.']
            ]
        },
        'thermal-tops-3pk': {
            specs: { 'Brand': "Simple Joys by Carter's", 'Quantity': '3 tops', 'Material': 'Cotton-blend thermal knit', 'Sleeve': 'Long sleeve', 'Neckline': 'Crew neck' },
            bullets: [
                ['Three tops per pack', 'Solid gray, mustard stripe and heather navy.'],
                ['Thermal waffle knit', 'Textured knit with ribbed cuffs and hem.'],
                ['Crew neck', 'A plain neckline that layers under a jacket or dungarees.']
            ]
        },
        'avatar-board-game': {
            specs: { 'Brand': 'Prospero Hall', 'Players': '2 to 4', 'Age Range': '10 years and up', 'Game Type': 'Cooperative adventure', 'Theme': 'Avatar: The Last Airbender' },
            bullets: [
                ['Cooperative play', 'Two to four players work together rather than against each other.'],
                ['Play as the team', 'Take the roles of Aang, Katara, Sokka and Toph.'],
                ['Ages 10 and up', 'An adventure game designed by Prospero Hall.']
            ]
        },
        'footed-sleep-play-2pk': {
            specs: { 'Brand': "Simple Joys by Carter's", 'Quantity': '2 sleepsuits', 'Material': 'Cotton', 'Closure': 'Two-way zip', 'Feet': 'Covered' },
            bullets: [
                ['Two sleepsuits per pack', 'One charcoal dinosaur print and one mint stripe.'],
                ['Two-way zip', 'Zips from either end so night changes do not mean undressing.'],
                ['Covered feet', 'Full-length legs with enclosed feet and a zip guard at the neck.']
            ]
        },
        'weekly-planner-2024': {
            specs: { 'Brand': 'Meera Lee Patel', 'Format': 'Spiral bound', 'Layout': 'Weekly', 'Year': '2024', 'Closure': 'Elastic band' },
            bullets: [
                ['Week-to-view layout', 'A full spread for every week of the year.'],
                ['Illustrated throughout', 'Original folk-art painting by Meera Lee Patel on the cover and inside.'],
                ['Spiral bound', 'Lies flat when open, with an elastic band to keep it closed.']
            ]
        },
        'hot-dots-numberblocks': {
            specs: { 'Brand': 'Educational Insights', 'Age Range': '5 years and up', 'Activities': '100+', 'Includes': 'Activity book and interactive pen', 'Subject': 'Numbers 11-20' },
            bullets: [
                ['Interactive pen included', 'The pen lights up and sounds out whether an answer is right.'],
                ['Over 100 activities', 'Covers counting, addition and comparison for the numbers 11 to 20.'],
                ['Numberblocks characters', 'Built around the characters from the Numberblocks television series.']
            ]
        },
        'snug-fit-pajama-5pc': {
            specs: { 'Brand': "Simple Joys by Carter's", 'Pieces': '5', 'Fit': 'Snug fit', 'Material': 'Cotton', 'Care': 'Machine washable' },
            bullets: [
                ['Five mix-and-match pieces', 'Tops, shorts and full-length bottoms that pair in several ways.'],
                ['Snug fit cotton', 'Cut close to the body as cotton sleepwear is required to be.'],
                ['Printed graphics', 'Dinosaur, robot and monster designs across the set.']
            ]
        }
    };

    PRODUCTS.forEach(function (p) {
        var extra = DETAILS[p.id];
        if (!extra) return;
        if (!p.specs) p.specs = extra.specs;
        if (!p.bullets) p.bullets = extra.bullets;
    });

    var index = {};
    PRODUCTS.forEach(function (p) {
        index[p.id] = p;
    });

    window.CATALOG = {
        all: PRODUCTS,
        byId: function (id) {
            return index[id] || null;
        },
        byRail: function (rail) {
            return PRODUCTS.filter(function (p) {
                return p.rail === rail;
            });
        },
        // Case-insensitive match over title, brand and category.
        search: function (query, category) {
            var q = String(query || '').trim().toLowerCase();
            return PRODUCTS.filter(function (p) {
                if (category && category !== 'All' && p.category !== category) return false;
                if (!q) return true;
                return (p.title + ' ' + p.brand + ' ' + p.category).toLowerCase().indexOf(q) !== -1;
            });
        },
        categories: function () {
            var seen = [];
            PRODUCTS.forEach(function (p) {
                if (seen.indexOf(p.category) === -1) seen.push(p.category);
            });
            return seen.sort();
        }
    };
}());
