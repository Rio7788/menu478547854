(function () {
  "use strict";

  const SRI_LANKA_LOCATIONS = {
    "Ampara": ["Ampara", "Kalmunai", "Akkaraipattu", "Sainthamaruthu", "Sammanthurai", "Pottuvil", "Arugam Bay", "Uhana", "Mahaoya", "Dehiattakandiya"],
    "Anuradhapura": ["Anuradhapura", "Kekirawa", "Thambuttegama", "Medawachchiya", "Eppawala", "Mihintale", "Talawa", "Galenbindunuwewa", "Nochchiyagama", "Habarana"],
    "Badulla": ["Badulla", "Bandarawela", "Ella", "Haputale", "Welimada", "Mahiyanganaya", "Passara", "Hali-Ela", "Diyatalawa", "Demodara"],
    "Batticaloa": ["Batticaloa", "Kattankudy", "Eravur", "Valaichchenai", "Chenkalady", "Kalkudah", "Oddamavadi", "Kaluwanchikudy"],
    "Colombo": ["Colombo 01 (Fort)", "Colombo 02 (Slave Island)", "Colombo 03 (Kollupitiya)", "Colombo 04 (Bambalapitiya)", "Colombo 05 (Kirulapone)", "Colombo 06 (Wellawatte)", "Colombo 07 (Cinnamon Gardens)", "Colombo 08 (Borella)", "Colombo 09 (Dematagoda)", "Colombo 10 (Maradana)", "Dehiwala", "Mount Lavinia", "Nugegoda", "Maharagama", "Kottawa", "Pannipitiya", "Rajagiriya", "Battaramulla", "Malabe", "Moratuwa", "Piliyandala", "Homagama", "Avissawella"],
    "Galle": ["Galle", "Unawatuna", "Hikkaduwa", "Ambalangoda", "Ahangama", "Karapitiya", "Bentota", "Elpitiya", "Baddegama", "Koggala", "Habaraduwa"],
    "Gampaha": ["Gampaha", "Negombo", "Wattala", "Ja-Ela", "Kandana", "Ragama", "Kelaniya", "Kiribathgoda", "Kadawatha", "Minuwangoda", "Nittambuwa", "Veyangoda", "Katunayake", "Seeduwa", "Mirigama"],
    "Hambantota": ["Hambantota", "Tangalle", "Tissamaharama", "Ambalantota", "Beliatta", "Walasmulla", "Weeraketiya", "Suriyawewa"],
    "Jaffna": ["Jaffna", "Nallur", "Chavakachcheri", "Point Pedro", "Chunnakam", "Manipay", "Tellippalai", "Kopay", "Kayts", "Kodikamam"],
    "Kalutara": ["Kalutara", "Panadura", "Horana", "Beruwala", "Aluthgama", "Wadduwa", "Bandaragama", "Matugama", "Ingiriya", "Payagala"],
    "Kandy": ["Kandy", "Peradeniya", "Katugastota", "Gampola", "Nawalapitiya", "Kundasale", "Digana", "Kadugannawa", "Pilimatalawa", "Akurana", "Wattegama"],
    "Kegalle": ["Kegalle", "Mawanella", "Warakapola", "Rambukkana", "Ruwanwella", "Deraniyagala", "Dehiowita", "Yatiyantota"],
    "Kilinochchi": ["Kilinochchi", "Paranthan", "Pallai", "Pooneryn", "Karachchi", "Mulankavil"],
    "Kurunegala": ["Kurunegala", "Kuliyapitiya", "Narammala", "Pannala", "Wariyapola", "Mawathagama", "Polgahawela", "Alawwa", "Nikaweratiya", "Galgamuwa", "Giriulla"],
    "Mannar": ["Mannar", "Pesalai", "Talaimannar", "Murunkan", "Nanattan", "Adampan", "Madhu"],
    "Matale": ["Matale", "Dambulla", "Sigiriya", "Galewela", "Ukuwela", "Rattota", "Naula", "Pallepola"],
    "Matara": ["Matara", "Weligama", "Mirissa", "Dikwella", "Akuressa", "Hakmana", "Kamburupitiya", "Deniyaya", "Devinuwara"],
    "Monaragala": ["Monaragala", "Wellawaya", "Buttala", "Kataragama", "Bibile", "Siyambalanduwa", "Thanamalwila"],
    "Mullaitivu": ["Mullaitivu", "Puthukkudiyiruppu", "Oddusuddan", "Mankulam", "Mallavi", "Thunukkai"],
    "Nuwara Eliya": ["Nuwara Eliya", "Hatton", "Talawakelle", "Maskeliya", "Ginigathena", "Ragala", "Walapane", "Kandapola", "Nanu Oya"],
    "Polonnaruwa": ["Polonnaruwa", "Kaduruwela", "Hingurakgoda", "Medirigiriya", "Minneriya", "Bakamoona", "Aralaganwila"],
    "Puttalam": ["Puttalam", "Chilaw", "Wennappuwa", "Marawila", "Nattandiya", "Dankotuwa", "Anamaduwa", "Kalpitiya", "Madampe"],
    "Ratnapura": ["Ratnapura", "Balangoda", "Embilipitiya", "Pelmadulla", "Eheliyagoda", "Kuruwita", "Kahawatta", "Rakwana", "Godakawela"],
    "Trincomalee": ["Trincomalee", "Kinniya", "Kantale", "Mutur", "Nilaveli", "Uppuveli", "Kuchchaveli"],
    "Vavuniya": ["Vavuniya", "Nedunkeni", "Cheddikulam", "Omanthai", "Settikulam", "Puliyankulam"]
  };

  const DISTRICT_COORDS = {
    "Ampara": { lat: 7.2975, lng: 81.6820 },
    "Anuradhapura": { lat: 8.3114, lng: 80.4037 },
    "Badulla": { lat: 6.9934, lng: 81.0550 },
    "Batticaloa": { lat: 7.7170, lng: 81.7006 },
    "Colombo": { lat: 6.9271, lng: 79.8612 },
    "Galle": { lat: 6.0535, lng: 80.2210 },
    "Gampaha": { lat: 7.0840, lng: 80.0098 },
    "Hambantota": { lat: 6.1246, lng: 81.1185 },
    "Jaffna": { lat: 9.6615, lng: 80.0255 },
    "Kalutara": { lat: 6.5854, lng: 79.9607 },
    "Kandy": { lat: 7.2906, lng: 80.6337 },
    "Kegalle": { lat: 7.2513, lng: 80.3464 },
    "Kilinochchi": { lat: 9.3803, lng: 80.3770 },
    "Kurunegala": { lat: 7.4863, lng: 80.3623 },
    "Mannar": { lat: 8.9810, lng: 79.9044 },
    "Matale": { lat: 7.4675, lng: 80.6234 },
    "Matara": { lat: 5.9549, lng: 80.5550 },
    "Monaragala": { lat: 6.8728, lng: 81.3507 },
    "Mullaitivu": { lat: 9.2671, lng: 80.8142 },
    "Nuwara Eliya": { lat: 6.9497, lng: 80.7891 },
    "Polonnaruwa": { lat: 7.9403, lng: 81.0188 },
    "Puttalam": { lat: 8.0408, lng: 79.8394 },
    "Ratnapura": { lat: 6.7056, lng: 80.3847 },
    "Trincomalee": { lat: 8.5874, lng: 81.2152 },
    "Vavuniya": { lat: 8.7514, lng: 80.4971 }
  };

  const TOWN_COORDS = {
    "Colombo 04 (Bambalapitiya)": { lat: 6.8935, lng: 79.8554 },
    "Colombo 03 (Kollupitiya)": { lat: 6.9061, lng: 79.8522 },
    "Ella": { lat: 6.8667, lng: 81.0466 },
    "Passara": { lat: 6.9436, lng: 81.1536 },
    "Bandarawela": { lat: 6.8329, lng: 80.9849 },
    "Negombo": { lat: 7.2345, lng: 79.8414 },
    "Nallur": { lat: 9.6746, lng: 80.0294 },
    "Mirissa": { lat: 5.9483, lng: 80.4716 },
    "Uppuveli": { lat: 8.6013, lng: 81.2133 },
    "Peradeniya": { lat: 7.2699, lng: 80.5938 },
    "Unawatuna": { lat: 6.0174, lng: 80.2489 },
    "Hikkaduwa": { lat: 6.1395, lng: 80.1063 }
  };

  const SAMPLE_RESTAURANTS = [
    {
      id: "shop-col-01",
      name: "Bamba Spice & Kottu House",
      district: "Colombo",
      town: "Colombo 04 (Bambalapitiya)",
      address: "No. 48 Galle Road, Bambalapitiya, Colombo 04",
      phone: "077 245 8810",
      mapsUrl: "https://maps.google.com/?q=6.8935,79.8554",
      lat: 6.8935,
      lng: 79.8554,
      googleRating: 4.6,
      hours: "10:30 AM - 11:30 PM",
      budgetTier: "budget",
      viewCount: 1842,
      image: "./assets/images/shop-colombo.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-col-1",
          name: "Chicken Cheese Kottu",
          category: "Kottu",
          description: "Freshly chopped godamba roti tossed on hot iron with spiced roast chicken, leeks, egg, and melted cheese.",
          normalPrice: 950,
          fullPrice: 1450,
          image: "./assets/images/menu-kottu.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-col-2",
          name: "Colombo Mutton Biriyani",
          category: "Biriyani",
          description: "Fragrant basmati rice slow-cooked with saffron, tender spiced mutton, boiled egg, and Malay pickle.",
          normalPrice: 1200,
          fullPrice: 1850,
          image: "./assets/images/menu-biriyani.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-col-3",
          name: "Hot Butter Cuttlefish & Fried Rice",
          category: "Seafood",
          description: "Crispy battered cuttlefish glazed in chili garlic butter served alongside wok-tossed basmati fried rice.",
          normalPrice: 1350,
          fullPrice: 1950,
          image: "./assets/images/menu-cuttlefish.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-kan-01",
      name: "Senkadagala Heritage Rice & Curry",
      district: "Kandy",
      town: "Kandy",
      address: "14 Dalada Veediya, Kandy",
      phone: "+94 71 456 7721",
      mapsUrl: "https://maps.google.com/?q=7.2936,80.6413",
      lat: 7.2936,
      lng: 80.6413,
      googleRating: 4.7,
      hours: "07:00 AM - 09:30 PM",
      budgetTier: "budget",
      viewCount: 1560,
      image: "./assets/images/shop-kandy.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-kan-1",
          name: "Kandyan Clay Pot Rice & Curry",
          category: "Rice & Curry",
          description: "Red kakulu rice with dhal, polos curry, gotukola sambol, papadam, and village chicken curry.",
          normalPrice: 650,
          fullPrice: 950,
          image: "./assets/images/menu-rice.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-kan-2",
          name: "String Hoppers & Kiri Hodi Set",
          category: "Hoppers & Breakfast",
          description: "Steamed red rice string hoppers served with coconut kiri hodi, pol sambol, and spicy chicken curry.",
          normalPrice: 480,
          fullPrice: 780,
          image: "./assets/images/menu-stringhoppers.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-gal-01",
      name: "Rampart Breeze Seafood & Hoppers",
      district: "Galle",
      town: "Galle",
      address: "29 Pedlar Street, Galle Fort, Galle",
      phone: "076 901 3344",
      mapsUrl: "https://maps.google.com/?q=6.0268,80.2170",
      lat: 6.0268,
      lng: 80.2170,
      googleRating: 4.8,
      hours: "08:00 AM - 10:30 PM",
      budgetTier: "moderate",
      viewCount: 2190,
      image: "./assets/images/shop-galle.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-gal-1",
          name: "Southern Prawn & Coconut Curry Meal",
          category: "Seafood",
          description: "Fresh Galle king prawns simmered in roasted southern spice paste and coconut milk with steamed rice.",
          normalPrice: 1650,
          fullPrice: 2450,
          image: "./assets/images/menu-prawns.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-gal-2",
          name: "Crispy Egg Hopper Platter",
          category: "Hoppers & Breakfast",
          description: "Lacy fermented rice-flour hoppers with soft-centered egg, lunumiris, and seeni sambol.",
          normalPrice: 750,
          fullPrice: 1150,
          image: "./assets/images/menu-hoppers.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-jaf-01",
      name: "Nallur Kool & Crab Kitchen",
      district: "Jaffna",
      town: "Nallur",
      address: "82 Point Pedro Road, Nallur, Jaffna",
      phone: "077 889 1122",
      mapsUrl: "https://maps.google.com/?q=9.6746,80.0294",
      lat: 9.6746,
      lng: 80.0294,
      googleRating: 4.7,
      hours: "07:30 AM - 09:45 PM",
      budgetTier: "budget",
      viewCount: 1410,
      image: "./assets/images/shop-jaffna.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-jaf-1",
          name: "Authentic Jaffna Crab Curry & Pittu",
          category: "Seafood",
          description: "Blue swimmer lagoon crab cooked in Jaffna roasted chili masala, paired with steamed kurakkan pittu.",
          normalPrice: 1400,
          fullPrice: 2200,
          image: "./assets/images/menu-crab.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-jaf-2",
          name: "Jaffna Palmyrah Dosai & Sambar",
          category: "Roti & Dosai",
          description: "Golden crispy dosai served with tangy tamarind sambar, coconut chutney, and rich mutton gravy.",
          normalPrice: 520,
          fullPrice: 820,
          image: "./assets/images/menu-dosai.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-bad-01",
      name: "Nine Arch Mist Cafe & Roti Corner",
      district: "Badulla",
      town: "Ella",
      address: "Main Street, Near Railway Station, Ella",
      phone: "+94754409988",
      mapsUrl: "https://maps.google.com/?q=6.8667,81.0466",
      lat: 6.8667,
      lng: 81.0466,
      googleRating: 4.5,
      hours: "06:30 AM - 10:00 PM",
      budgetTier: "budget",
      viewCount: 1735,
      image: "./assets/images/shop-ella.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-bad-1",
          name: "Hill Country Pol Roti & Lunu Miris",
          category: "Roti & Dosai",
          description: "Stone-griddle coconut roti served piping hot with spicy Maldive fish lunu miris and devilled chicken.",
          normalPrice: 550,
          fullPrice: 890,
          image: "./assets/images/menu-polroti.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-bad-2",
          name: "Ella Special Masala Kottu",
          category: "Kottu",
          description: "Mountain-style vegetable and egg kottu finished with ginger-garlic pepper roast chicken gravy.",
          normalPrice: 850,
          fullPrice: 1280,
          image: "./assets/images/menu-kottu.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-bad-02",
      name: "Passara Highland Bath Kade & Bakery",
      district: "Badulla",
      town: "Passara",
      address: "19 Badulla-Passara Road, Passara",
      phone: "077 512 4409",
      mapsUrl: "https://maps.google.com/?q=6.9436,81.1536",
      lat: 6.9436,
      lng: 81.1536,
      googleRating: 4.5,
      hours: "06:30 AM - 09:30 PM",
      budgetTier: "budget",
      viewCount: 940,
      image: "./assets/images/shop-passara.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-bad-3",
          name: "Uva Estate Rice & Chicken Curry",
          category: "Rice & Curry",
          description: "Steaming red samba rice with spiced highland chicken curry, dhal, brinjal moju, and papadam.",
          normalPrice: 580,
          fullPrice: 880,
          image: "./assets/images/menu-rice.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-bad-4",
          name: "Uva Tea & Hot Mutton Rolls",
          category: "Tea & Short Eats",
          description: "Freshly brewed Uva highland tea served with crispy spiced mutton rolls and vegetable patties.",
          normalPrice: 420,
          fullPrice: 700,
          image: "./assets/images/menu-snacks.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-gam-01",
      name: "Negombo Lagoon Catch & Grill",
      district: "Gampaha",
      town: "Negombo",
      address: "112 Porutota Road, Ethukala, Negombo",
      phone: "072 334 5501",
      mapsUrl: "https://maps.google.com/?q=7.2345,79.8414",
      lat: 7.2345,
      lng: 79.8414,
      googleRating: 4.4,
      hours: "11:00 AM - 11:00 PM",
      budgetTier: "moderate",
      viewCount: 1120,
      image: "./assets/images/shop-negombo.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-gam-1",
          name: "Lagoon Devilled Prawns & Garlic Rice",
          category: "Seafood",
          description: "Wok-seared tiger prawns with capsicum, onions, and chili-tomato glaze over buttered garlic rice.",
          normalPrice: 1500,
          fullPrice: 2300,
          image: "./assets/images/menu-prawns.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-kur-01",
      name: "Athugala Royal Bath Kade",
      district: "Kurunegala",
      town: "Kurunegala",
      address: "35 Colombo Road, Kurunegala",
      phone: "071 678 2200",
      mapsUrl: "https://maps.google.com/?q=7.4863,80.3623",
      lat: 7.4863,
      lng: 80.3623,
      googleRating: 4.3,
      hours: "06:45 AM - 09:00 PM",
      budgetTier: "budget",
      viewCount: 980,
      image: "./assets/images/shop-kurunegala.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-kur-1",
          name: "Wayamba Black Pork & Red Rice",
          category: "Rice & Curry",
          description: "Slow-braised spiced black pork curry with red samba rice, cashew curry, and fried brinjal moju.",
          normalPrice: 780,
          fullPrice: 1150,
          image: "./assets/images/menu-pork.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "m-kur-2",
          name: "Morning Kiribath & Katta Sambol",
          category: "Hoppers & Breakfast",
          description: "Creamy coconut milk rice diamonds served with fiery chili onion katta sambol and fish curry.",
          normalPrice: 380,
          fullPrice: 620,
          image: "./assets/images/menu-kiribath.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-mat-01",
      name: "Mirissa Coconut Palm Shack",
      district: "Matara",
      town: "Mirissa",
      address: "Bandaramulla Beach Road, Mirissa",
      phone: "078 512 9044",
      mapsUrl: "https://maps.google.com/?q=5.9483,80.4716",
      lat: 5.9483,
      lng: 80.4716,
      googleRating: 4.6,
      hours: "07:30 AM - 10:30 PM",
      budgetTier: "budget",
      viewCount: 1325,
      image: "./assets/images/shop-mirissa.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-mat-1",
          name: "Ruhunu Ambul Thiyal & Rice",
          category: "Rice & Curry",
          description: "Tangy goraka-spiced tuna curry slow-cooked in clay pot, served with steamed rice and dhal.",
          normalPrice: 720,
          fullPrice: 1080,
          image: "./assets/images/menu-fish.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-tri-01",
      name: "Uppuveli Bay Spice Terrace",
      district: "Trincomalee",
      town: "Uppuveli",
      address: "44 Alles Garden Road, Uppuveli, Trincomalee",
      phone: "+94 74 221 7800",
      mapsUrl: "https://maps.google.com/?q=8.6013,81.2133",
      lat: 8.6013,
      lng: 81.2133,
      googleRating: 4.5,
      hours: "08:00 AM - 10:00 PM",
      budgetTier: "moderate",
      viewCount: 890,
      image: "./assets/images/shop-trinco.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-tri-1",
          name: "East Coast Grilled Seer Fish Steak",
          category: "Seafood",
          description: "Char-grilled seer fish marinated in lime, turmeric, and crushed black pepper with herb fries.",
          normalPrice: 1450,
          fullPrice: 2150,
          image: "./assets/images/menu-fish.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    {
      id: "shop-nuw-01",
      name: "Gregory Mist Tea & Short Eats",
      district: "Nuwara Eliya",
      town: "Nuwara Eliya",
      address: "18 Queen Elizabeth Drive, Nuwara Eliya",
      phone: "070 412 6611",
      mapsUrl: "https://maps.google.com/?q=6.9577,80.7812",
      lat: 6.9577,
      lng: 80.7812,
      googleRating: 4.4,
      hours: "07:00 AM - 08:30 PM",
      budgetTier: "budget",
      viewCount: 1054,
      image: "./assets/images/shop-nuwaraeliya.jpg",
      remoteFallback: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
      status: "active",
      menu: [
        {
          id: "m-nuw-1",
          name: "Nuwara Eliya Tea & Fish Cutlet Platter",
          category: "Tea & Short Eats",
          description: "Single-estate high-grown Ceylon BOP tea paired with crispy spiced fish cutlets and mutton rolls.",
          normalPrice: 490,
          fullPrice: 820,
          image: "./assets/images/menu-snacks.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
        }
      ]
    }
  ];

  const DISH_EXPLORER_CATEGORIES = [
    { id: "all", label: "All Dishes", icon: "utensils" },
    { id: "Kottu", label: "Kottu", icon: "flame" },
    { id: "Rice & Curry", label: "Rice & Curry", icon: "soup" },
    { id: "Seafood", label: "Crab & Seafood", icon: "fish" },
    { id: "Biriyani", label: "Biriyani", icon: "chef-hat" },
    { id: "Hoppers & Breakfast", label: "Hoppers & Kiribath", icon: "sunrise" },
    { id: "Roti & Dosai", label: "Roti & Dosai", icon: "disc" },
    { id: "Tea & Short Eats", label: "Tea & Short Eats", icon: "coffee" }
  ];

  const STORAGE_KEYS = {
    THEME: "ceylontable_theme",
    VIEWED_SHOPS: "ceylontable_session_viewed"
  };

  const state = {
    locationMode: "all",        // "all" | "gps" | "district" | "town"
    selectedDistrict: "",
    selectedTown: "",
    referenceCoords: null,
    exploreMode: "restaurants", // "restaurants" | "dishes"
    searchTab: "all",           // "all" | "dishes" | "restaurants"
    selectedDishCategory: "all",
    activeFilter: "all",
    activeDishFilter: "all",
    keyword: "",
    activeSuggestionIdx: -1,
    currentSuggestions: [],
    shops: [],
    sessionViewedIds: new Set()
  };

  function lucideIcon(name, extraClass) {
    return "<i data-lucide='" + escapeHtml(name) + "' class='icon " + escapeHtml(extraClass || "icon-xs") + "' aria-hidden='true'></i>";
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function trackGA4Event(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, Object.assign({
        send_to: window.GA4_MEASUREMENT_ID
      }, params || {}));
    }
  }

  function normalizeSriLankanPhone(rawInput) {
    const cleaned = String(rawInput || "").replace(/[\s\-()]/g, "");
    const match = cleaned.match(/^(?:\+94|94|0)?(7[01245678][0-9]{7})$/);
    return match ? "+94" + match[1] : null;
  }

  function formatDisplayPhone(rawInput) {
    const norm = normalizeSriLankanPhone(rawInput);
    if (!norm) return rawInput || "";
    return norm.slice(0, 3) + " " + norm.slice(3, 5) + " " + norm.slice(5, 8) + " " + norm.slice(8);
  }

  function isValidGmail(email) {
    return /^[^\s@]+@gmail\.com$/i.test(String(email || "").trim());
  }

  function isStrongPassword(pw) {
    return /.{8,}/.test(pw) && /[A-Z]/.test(pw) && /[a-z]/.test(pw) && /[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatLKR(amount) {
    return "Rs. " + Number(amount || 0).toLocaleString("en-LK");
  }

  /* =========================================================
     Fuzzy, Prefix & Phonetic Matching Engine
     Supports "bado" -> Badulla, "kott" -> Kottu, "colo" -> Colombo
     ========================================================= */
  function phoneticKey(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\bcol\b/g, "colombo")
      .replace(/ph/g, "f")
      .replace(/th/g, "t")
      .replace(/dh/g, "d")
      .replace(/bh/g, "b")
      .replace(/kh/g, "k")
      .replace(/sh/g, "s")
      .replace(/w/g, "v")
      .replace(/y/g, "i")
      .replace(/c(?=[aouk\s]|$)/g, "k")
      .replace(/oo/g, "u")
      .replace(/ee/g, "i")
      .replace(/aa/g, "a")
      .replace(/([a-z])\1+/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  function editDistance(a, b) {
    const la = a.length;
    const lb = b.length;
    if (la === 0) return lb;
    if (lb === 0) return la;
    const dp = [];
    for (let i = 0; i <= la; i++) {
      dp[i] = [i];
    }
    for (let j = 0; j <= lb; j++) {
      dp[0][j] = j;
    }
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[la][lb];
  }

  function scoreMatch(rawQuery, targetText, extraAliases) {
    const q = String(rawQuery || "").trim().toLowerCase();
    const t = String(targetText || "").trim().toLowerCase();
    if (!q || !t) return 0;

    if (t === q) return 120;
    if (t.indexOf(q) === 0) return 105;

    const words = t.split(/[\s()\-&,]+/).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      if (words[i].indexOf(q) === 0) return 92;
    }
    if (t.indexOf(q) !== -1) return 80;

    // Phonetic prefix / substring match (e.g. "kolo" -> "Colombo", "kott" -> "Kottu", "jafna" -> "Jaffna")
    const pq = phoneticKey(q).replace(/\s+/g, "");
    const pt = phoneticKey(t).replace(/\s+/g, "");
    if (pq.length >= 2) {
      if (pt.indexOf(pq) === 0) return 76;
      const pWords = phoneticKey(t).split(" ").filter(Boolean);
      for (let i = 0; i < pWords.length; i++) {
        if (pWords[i].indexOf(pq) === 0) return 72;
      }
      if (pq.length >= 3 && pt.indexOf(pq) !== -1) return 66;
    }

    // Prefix-tolerant fuzzy match for 3+ chars (e.g. "bado" -> "Badulla", "pasra" -> "Passara", "biryani" -> "Biriyani")
    if (pq.length >= 3) {
      const pWords = phoneticKey(t).split(" ").filter(Boolean);
      const maxEdits = pq.length >= 6 ? 2 : 1;
      for (let i = 0; i < pWords.length; i++) {
        const w = pWords[i];
        if (w.length >= pq.length - 1) {
          const prefixSlice = w.slice(0, Math.min(w.length, pq.length));
          const dist = editDistance(pq, prefixSlice);
          if (dist <= maxEdits && pq[0] === w[0]) {
            return 62 - dist * 6;
          }
          if (w.length <= pq.length + 2) {
            const fullDist = editDistance(pq, w);
            if (fullDist <= maxEdits && pq[0] === w[0]) {
              return 58 - fullDist * 6;
            }
          }
        }
      }
    }

    if (Array.isArray(extraAliases)) {
      for (let i = 0; i < extraAliases.length; i++) {
        const aliasScore = scoreMatch(q, extraAliases[i]);
        if (aliasScore > 0) return Math.max(aliasScore - 8, 45);
      }
    }

    return 0;
  }

  function highlightMatchedText(text, rawQuery) {
    const safeText = String(text || "");
    const q = String(rawQuery || "").trim();
    if (!q) return escapeHtml(safeText);

    const idx = safeText.toLowerCase().indexOf(q.toLowerCase());
    if (idx !== -1) {
      return (
        escapeHtml(safeText.slice(0, idx)) +
        "<span class='suggestion-match'>" + escapeHtml(safeText.slice(idx, idx + q.length)) + "</span>" +
        escapeHtml(safeText.slice(idx + q.length))
      );
    }

    // Fallback prefix highlight for phonetic/fuzzy matches (e.g. "bado" -> highlight "Badu" in "Badulla")
    const prefixLen = Math.min(q.length, safeText.length);
    if (safeText.toLowerCase().slice(0, 2) === q.toLowerCase().slice(0, 2)) {
      return (
        "<span class='suggestion-match'>" + escapeHtml(safeText.slice(0, prefixLen)) + "</span>" +
        escapeHtml(safeText.slice(prefixLen))
      );
    }
    return escapeHtml(safeText);
  }

  function createSvgFallback(title) {
    const safeTitle = String(title || "CeylonTable").replace(/[<>&"']/g, "");
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'>" +
        "<rect width='800' height='500' fill='#141820'/>" +
        "<circle cx='400' cy='200' r='68' fill='rgba(249,115,22,0.16)'/>" +
        "<g transform='translate(376,176) scale(2)' fill='none' stroke='#f97316' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>" +
          "<path d='M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2'/>" +
          "<path d='M7 2v20'/>" +
          "<path d='M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7'/>" +
        "</g>" +
        "<text x='400' y='324' fill='#f8fafc' font-family='sans-serif' font-weight='700' font-size='26' text-anchor='middle'>" + safeTitle + "</text>" +
        "<text x='400' y='360' fill='#94a3b8' font-family='sans-serif' font-size='16' text-anchor='middle'>CeylonTable • Sri Lanka</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function bindImageFallbacks(root) {
    (root || document).querySelectorAll("img[data-svg-title]").forEach(function (img) {
      let stage = 0;
      img.addEventListener("error", function handleImgError() {
        const remote = img.getAttribute("data-remote-fallback");
        if (stage === 0 && remote && img.src !== remote) {
          stage = 1;
          img.src = remote;
          return;
        }
        img.removeEventListener("error", handleImgError);
        img.src = createSvgFallback(img.getAttribute("data-svg-title"));
      });
    });
  }

  function loadSessionViews() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEYS.VIEWED_SHOPS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) state.sessionViewedIds = new Set(parsed);
      }
    } catch (e) {
      state.sessionViewedIds = new Set();
    }
  }

  function saveSessionViews() {
    try {
      sessionStorage.setItem(STORAGE_KEYS.VIEWED_SHOPS, JSON.stringify(Array.from(state.sessionViewedIds)));
    } catch (e) {}
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = function (deg) { return (deg * Math.PI) / 180; };
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3400);
  }

  function initHeaderScrollAndDrawer() {
    const header = document.getElementById("siteHeader");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");

    function updateHeader() {
      if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    if (mobileBtn && drawer) {
      mobileBtn.addEventListener("click", function () {
        const willShow = drawer.hidden;
        drawer.hidden = !willShow;
        mobileBtn.setAttribute("aria-expanded", String(willShow));
      });
      drawer.querySelectorAll("a.drawer-link").forEach(function (a) {
        a.addEventListener("click", function () {
          drawer.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function renderThemeButtonIcon(theme) {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    toggle.innerHTML = lucideIcon(theme === "dark" ? "sun" : "moon", "icon-sm theme-icon");
    refreshIcons();
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    const theme = saved || "dark";
    document.documentElement.setAttribute("data-theme", theme);
    renderThemeButtonIcon(theme);

    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(STORAGE_KEYS.THEME, next);
        renderThemeButtonIcon(next);
      });
    }
  }

  function getTimeMoodConfig() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) {
      return {
        icon: "sunrise",
        pill: "Morning • Breakfast & Kiribath",
        sub: "Start typing a dish, restaurant name, or town (Badulla, Passara, Ella, Colombo) for instant suggestions.",
        dishNote: "Morning favourites right now: Hoppers, String Hoppers, Kiribath & Dosai.",
        tags: ["Hoppers", "Kiribath", "Dosai", "Ella"],
        defaultCategory: "Hoppers & Breakfast"
      };
    }
    if (hour >= 11 && hour < 16) {
      return {
        icon: "sun",
        pill: "Afternoon • Lunch & Rice & Curry",
        sub: "Start typing a dish, restaurant name, or town (Badulla, Passara, Kandy, Colombo) for instant suggestions.",
        dishNote: "Midday favourites right now: Rice & Curry, Biriyani & Fresh Seafood.",
        tags: ["Rice & Curry", "Biriyani", "Passara", "Kandy"],
        defaultCategory: "Rice & Curry"
      };
    }
    if (hour >= 16 && hour < 19) {
      return {
        icon: "coffee",
        pill: "Evening • Snacks & Ceylon Tea",
        sub: "Start typing pol roti, tea, restaurants, or towns across Sri Lanka for instant suggestions.",
        dishNote: "Evening cravings right now: Pol Roti, Tea & Short Eats, and Crispy Cuttlefish.",
        tags: ["Pol Roti", "Tea", "Ella", "Galle"],
        defaultCategory: "Tea & Short Eats"
      };
    }
    return {
      icon: "moon",
      pill: "Night • Dinner & Hot Kottu",
      sub: "Start typing a dish (Kottu), restaurant name, or town (Badulla, Passara, Ella, Colombo) for instant suggestions.",
      dishNote: "Tonight's top cravings: Hot Kottu, Biriyani, Egg Hoppers & Seafood.",
      tags: ["Kottu", "Biriyani", "Badulla", "Colombo"],
      defaultCategory: "Kottu"
    };
  }

  function applyTimeOfDayContext() {
    const mood = getTimeMoodConfig();
    const pill = document.getElementById("timeMoodPill");
    const sub = document.getElementById("timeContextSub") || document.querySelector(".search-panel-sub");
    const tagsWrap = document.getElementById("timeMoodTags");
    const dishNote = document.getElementById("dishTimeContextLabel");

    if (pill) {
      pill.innerHTML = lucideIcon(mood.icon, "icon-xs") + "<span>" + escapeHtml(mood.pill) + "</span>";
    }
    if (sub) sub.textContent = mood.sub;
    if (dishNote) dishNote.textContent = mood.dishNote;

    if (tagsWrap) {
      tagsWrap.innerHTML = mood.tags.map(function (tag) {
        return "<button type='button' class='mood-tag' data-mood-query='" + escapeHtml(tag) + "'>" + lucideIcon("search", "icon-xs") + "<span>" + escapeHtml(tag) + "</span></button>";
      }).join("");

      tagsWrap.querySelectorAll(".mood-tag").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const q = btn.getAttribute("data-mood-query") || "";
          state.keyword = q;
          state.searchTab = "all";
          const input = document.getElementById("keywordSearch");
          if (input) input.value = q;
          updateClearKeywordBtn();
          closeSearchSuggestions();
          setUnifiedSearchTab("all");
          const discovery = document.getElementById("discoverySection");
          if (discovery) discovery.scrollIntoView({ behavior: "smooth" });
        });
      });
    }
    refreshIcons();
  }

  /* =========================================================
     Live Autocomplete Suggestions Engine
     ========================================================= */
  function buildSuggestionCatalog() {
    const catalog = [];
    const seen = new Set();

    function addItem(item) {
      const key = item.type + "::" + item.value.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      catalog.push(item);
    }

    // 1. Dish Categories & Popular Sri Lankan Dishes
    DISH_EXPLORER_CATEGORIES.forEach(function (cat) {
      if (cat.id === "all") return;
      addItem({
        type: "dish",
        badge: "Dish",
        icon: cat.icon,
        title: cat.id === "Seafood" ? "Seafood & Crab" : cat.id,
        subtitle: "Explore all " + cat.label + " across Sri Lanka",
        value: cat.id === "Seafood" ? "Seafood" : cat.id,
        aliases: cat.id === "Kottu" ? ["kottu roti", "kotthu", "kott", "cheese kottu"] :
                 cat.id === "Rice & Curry" ? ["rice and curry", "bath", "bath kade"] :
                 cat.id === "Biriyani" ? ["biryani", "buriyani"] :
                 cat.id === "Hoppers & Breakfast" ? ["appa", "hoppers", "string hoppers", "kiribath"] : []
      });
    });

    state.shops.filter(function (s) { return s.status === "active"; }).forEach(function (shop) {
      // 2. Menu Dishes
      (shop.menu || []).forEach(function (dish) {
        addItem({
          type: "dish",
          badge: "Dish",
          icon: "utensils-crossed",
          title: dish.name,
          subtitle: shop.name + " • " + formatLKR(dish.normalPrice),
          value: dish.name,
          aliases: [dish.category]
        });
      });

      // 3. Restaurants / Hotels
      addItem({
        type: "restaurant",
        badge: "Restaurant",
        icon: "store",
        title: shop.name,
        subtitle: shop.town + ", " + shop.district + " • Google " + (shop.googleRating ? shop.googleRating.toFixed(1) : "N/A"),
        value: shop.name,
        aliases: [shop.town, shop.district]
      });
    });

    // 4. All 25 Districts & Towns/Cities
    Object.keys(SRI_LANKA_LOCATIONS).sort().forEach(function (district) {
      addItem({
        type: "location",
        locKind: "district",
        district: district,
        town: "",
        badge: "District",
        icon: "globe",
        title: district,
        subtitle: "Sri Lanka District • " + SRI_LANKA_LOCATIONS[district].length + " towns",
        value: district,
        aliases: []
      });

      SRI_LANKA_LOCATIONS[district].forEach(function (town) {
        addItem({
          type: "location",
          locKind: "town",
          district: district,
          town: town,
          badge: "Town",
          icon: "map-pin",
          title: town,
          subtitle: district + " District",
          value: town,
          aliases: []
        });
      });
    });

    return catalog;
  }

  function getLiveSuggestions(rawQuery) {
    const q = String(rawQuery || "").trim();
    if (!q) return [];

    const catalog = buildSuggestionCatalog();
    const scored = [];

    catalog.forEach(function (item) {
      const s = scoreMatch(q, item.title, item.aliases);
      if (s > 0) {
        // Give gentle priority boost to Districts and core Dishes on close ties
        const priorityBoost = item.locKind === "district" ? 4 : (item.type === "dish" ? 2 : 0);
        scored.push({ item: item, score: s + priorityBoost });
      }
    });

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.title.localeCompare(b.item.title);
    });

    return scored.slice(0, 9).map(function (entry) { return entry.item; });
  }

  function renderSearchSuggestions(rawQuery) {
    const list = document.getElementById("searchSuggestions");
    const input = document.getElementById("keywordSearch");
    if (!list || !input) return;

    const q = String(rawQuery || "").trim();
    if (!q) {
      closeSearchSuggestions();
      return;
    }

    const suggestions = getLiveSuggestions(q);
    state.currentSuggestions = suggestions;
    state.activeSuggestionIdx = -1;

    if (suggestions.length === 0) {
      closeSearchSuggestions();
      return;
    }

    list.innerHTML = suggestions.map(function (item, idx) {
      const badgeClass =
        item.type === "dish" ? "is-dish" :
        item.type === "location" ? "is-location" : "is-restaurant";

      return (
        "<li id='search-sug-" + idx + "' class='suggestion-item' role='option' aria-selected='false' data-sug-idx='" + idx + "' data-sug-type='" + escapeHtml(item.type) + "'>" +
          "<div class='suggestion-main'>" +
            "<span class='suggestion-icon'>" + lucideIcon(item.icon, "icon-sm") + "</span>" +
            "<div class='suggestion-text'>" +
              "<span class='suggestion-title'>" + highlightMatchedText(item.title, q) + "</span>" +
              "<span class='suggestion-sub'>" + escapeHtml(item.subtitle) + "</span>" +
            "</div>" +
          "</div>" +
          "<span class='suggestion-type-badge " + badgeClass + "'>" + escapeHtml(item.badge) + "</span>" +
        "</li>"
      );
    }).join("");

    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.removeAttribute("aria-activedescendant");

    list.querySelectorAll(".suggestion-item").forEach(function (el) {
      el.addEventListener("mousedown", function (e) {
        // Use mousedown so selection fires cleanly before input blur
        e.preventDefault();
        const idx = Number(el.getAttribute("data-sug-idx"));
        applySearchSuggestion(state.currentSuggestions[idx]);
      });
    });

    refreshIcons();
  }

  function closeSearchSuggestions() {
    const list = document.getElementById("searchSuggestions");
    const input = document.getElementById("keywordSearch");
    if (list) {
      list.hidden = true;
      list.innerHTML = "";
    }
    if (input) {
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
    }
    state.activeSuggestionIdx = -1;
    state.currentSuggestions = [];
  }

  function highlightActiveSuggestion(nextIdx) {
    const list = document.getElementById("searchSuggestions");
    const input = document.getElementById("keywordSearch");
    if (!list || state.currentSuggestions.length === 0) return;

    const total = state.currentSuggestions.length;
    state.activeSuggestionIdx = ((nextIdx % total) + total) % total;

    list.querySelectorAll(".suggestion-item").forEach(function (el, idx) {
      const isActive = idx === state.activeSuggestionIdx;
      el.classList.toggle("active", isActive);
      el.setAttribute("aria-selected", String(isActive));
      if (isActive) {
        if (input) input.setAttribute("aria-activedescendant", el.id);
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function applySearchSuggestion(item) {
    if (!item) return;
    const input = document.getElementById("keywordSearch");

    if (item.type === "location") {
      // Clear keyword and scope location cleanly, OR search by location name
      // Let's apply the location scope AND set clean search or show spots at that location immediately!
      state.keyword = item.value;
      if (input) input.value = item.value;
      updateClearKeywordBtn();
      closeSearchSuggestions();

      // Also set reference coordinates so distance badges & Near chip stay helpful if user taps Near
      state.referenceCoords = item.locKind === "town"
        ? (TOWN_COORDS[item.town] || DISTRICT_COORDS[item.district] || null)
        : (DISTRICT_COORDS[item.district] || null);

      setUnifiedSearchTab("all");
      trackGA4Event("select_autocomplete_location", { value: item.value, kind: item.locKind });
    } else if (item.type === "dish") {
      state.keyword = item.value;
      if (input) input.value = item.value;
      updateClearKeywordBtn();
      closeSearchSuggestions();
      setUnifiedSearchTab("all");
      trackGA4Event("select_autocomplete_dish", { value: item.value });
    } else {
      state.keyword = item.value;
      if (input) input.value = item.value;
      updateClearKeywordBtn();
      closeSearchSuggestions();
      setUnifiedSearchTab("restaurants");
      trackGA4Event("select_autocomplete_restaurant", { value: item.value });
    }

    const discovery = document.getElementById("discoverySection");
    if (discovery) discovery.scrollIntoView({ behavior: "smooth" });
  }

  function renderDishSelectorChips() {
    const wrap = document.getElementById("dishSelectorChips");
    if (!wrap) return;

    const mood = getTimeMoodConfig();
    const ordered = DISH_EXPLORER_CATEGORIES.slice().sort(function (a, b) {
      if (a.id === "all") return -1;
      if (b.id === "all") return 1;
      if (a.id === mood.defaultCategory) return -1;
      if (b.id === mood.defaultCategory) return 1;
      return 0;
    });

    wrap.innerHTML = ordered.map(function (cat) {
      const active = state.selectedDishCategory === cat.id ? "active" : "";
      return (
        "<button type='button' class='dish-select-chip " + active + "' data-dish-cat='" + escapeHtml(cat.id) + "'>" +
          lucideIcon(cat.icon, "icon-xs") +
          "<span>" + escapeHtml(cat.label) + "</span>" +
        "</button>"
      );
    }).join("");

    wrap.querySelectorAll(".dish-select-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.selectedDishCategory = btn.getAttribute("data-dish-cat") || "all";
        renderDishSelectorChips();
        renderDiscovery();
        trackGA4Event("select_dish_category", { category: state.selectedDishCategory });
      });
    });
    refreshIcons();
  }

  function getActiveLocationShortLabel() {
    if (state.locationMode === "gps") return "GPS";
    if (state.locationMode === "town" && state.selectedTown) return state.selectedTown;
    if (state.locationMode === "district" && state.selectedDistrict) return state.selectedDistrict;
    return "";
  }

  function getActiveLocationFullLabel() {
    if (state.locationMode === "gps") return "Your Current GPS Location";
    if (state.locationMode === "town" && state.selectedTown) {
      return state.selectedTown + ", " + state.selectedDistrict + " District";
    }
    if (state.locationMode === "district" && state.selectedDistrict) {
      return state.selectedDistrict + " District (All Towns)";
    }
    return "All 25 Districts across Sri Lanka";
  }

  function updateLocationUI() {
    const panel = document.getElementById("modeSelectorPanel");
    const badge = document.getElementById("locationStepBadge");
    const note = document.getElementById("modeLocationNote");
    const inlineBtn = document.getElementById("openNearFromModeBtn");
    const gpsBtn = document.getElementById("gpsBtn");
    const hasLoc = state.locationMode !== "all";
    const shortLabel = getActiveLocationShortLabel();

    if (panel) panel.classList.toggle("location-ready", hasLoc);

    if (badge) {
      badge.innerHTML = hasLoc
        ? lucideIcon("check-circle-2", "icon-xs") + "<span>Location Active • Browse Mode</span>"
        : lucideIcon("compass", "icon-xs") + "<span>Browse by Mode</span>";
    }
    if (note) {
      note.textContent = "Currently browsing: " + getActiveLocationFullLabel();
    }
    if (inlineBtn) {
      inlineBtn.innerHTML = lucideIcon("map-pin", "icon-xs") + "<span>" + (shortLabel ? "Near: " + escapeHtml(shortLabel) : "Near") + "</span>";
    }
    if (gpsBtn) {
      gpsBtn.classList.toggle("active", state.locationMode === "gps");
    }

    document.querySelectorAll(".near-filter-chip").forEach(function (chip) {
      chip.classList.toggle("location-set", hasLoc);
      const labelSpan = chip.querySelector(".near-chip-label");
      if (labelSpan) {
        labelSpan.textContent = shortLabel ? "Near: " + shortLabel : "Near";
      }
    });

    refreshIcons();
  }

  function setExploreMode(mode, shouldScroll) {
    state.exploreMode = mode === "dishes" ? "dishes" : "restaurants";

    const restBtn = document.getElementById("modeRestaurantsBtn");
    const dishBtn = document.getElementById("modeDishesBtn");
    if (restBtn) {
      const active = state.exploreMode === "restaurants";
      restBtn.classList.toggle("active", active);
      restBtn.setAttribute("aria-selected", String(active));
    }
    if (dishBtn) {
      const active = state.exploreMode === "dishes";
      dishBtn.classList.toggle("active", active);
      dishBtn.setAttribute("aria-selected", String(active));
    }

    renderDiscovery();
    trackGA4Event("switch_explore_mode", { mode: state.exploreMode });

    if (shouldScroll) {
      const sec = document.getElementById("discoverySection");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  }

  /* =========================================================
     "Near" Location Picker: GPS First + Single Combined Combobox
     (Shows ONLY 25 Districts when empty; matches Districts + Towns when typing)
     ========================================================= */
  function openNearModal() {
    const modal = document.getElementById("nearModal");
    const input = document.getElementById("nearLocationSearch");
    const clearSearchBtn = document.getElementById("clearNearSearchBtn");
    if (!modal) return;

    if (input) input.value = "";
    if (clearSearchBtn) clearSearchBtn.hidden = true;
    renderNearComboboxOptions("");
    modal.hidden = false;
    refreshIcons();
    if (input) {
      setTimeout(function () { input.focus(); }, 40);
    }
  }

  function closeNearModal() {
    const modal = document.getElementById("nearModal");
    if (modal) modal.hidden = true;
  }

  function renderNearComboboxOptions(rawQuery) {
    const list = document.getElementById("nearLocationOptions");
    const hint = document.getElementById("nearComboboxHint");
    if (!list) return;

    const q = String(rawQuery || "").trim();
    const districts = Object.keys(SRI_LANKA_LOCATIONS).sort();

    // When NOT typing: show ONLY the 25 Districts list
    if (!q) {
      if (hint) {
        hint.textContent = "Showing all 25 districts — start typing to also match towns & cities.";
      }
      list.innerHTML = districts.map(function (district) {
        const isSelected = state.locationMode === "district" && state.selectedDistrict === district;
        return (
          "<li class='near-option-item " + (isSelected ? "selected" : "") + "' role='option' aria-selected='" + String(isSelected) + "' data-loc-type='district' data-district='" + escapeHtml(district) + "' tabindex='0'>" +
            "<span class='near-option-main'>" +
              lucideIcon("map-pin", "icon-xs") +
              "<span class='near-option-title'>" + escapeHtml(district) + "</span>" +
            "</span>" +
            "<span class='near-option-meta'>District • " + SRI_LANKA_LOCATIONS[district].length + " towns</span>" +
          "</li>"
        );
      }).join("");
      bindNearOptionClicks(list);
      refreshIcons();
      return;
    }

    // When typing: match BOTH District names and smaller Town/City names (with fuzzy/phonetic matching)
    const matches = [];
    districts.forEach(function (district) {
      const dScore = scoreMatch(q, district);
      if (dScore > 0) {
        matches.push({
          type: "district",
          district: district,
          town: "",
          title: district,
          meta: "District (" + SRI_LANKA_LOCATIONS[district].length + " towns)",
          score: dScore + 5
        });
      }
      SRI_LANKA_LOCATIONS[district].forEach(function (town) {
        const tScore = scoreMatch(q, town);
        if (tScore > 0) {
          matches.push({
            type: "town",
            district: district,
            town: town,
            title: town,
            meta: district + " District",
            score: tScore
          });
        }
      });
    });

    matches.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.title.localeCompare(b.title);
    });

    if (hint) {
      hint.textContent = matches.length + " matching district" + (matches.length === 1 ? "" : "s") + " & town" + (matches.length === 1 ? "" : "s") + " found.";
    }

    if (matches.length === 0) {
      list.innerHTML = "<li class='dropdown-empty'>No matching district or town found for \"" + escapeHtml(q) + "\"</li>";
      return;
    }

    list.innerHTML = matches.map(function (item) {
      const isSelected =
        (item.type === "district" && state.locationMode === "district" && state.selectedDistrict === item.district) ||
        (item.type === "town" && state.locationMode === "town" && state.selectedTown === item.town && state.selectedDistrict === item.district);

      return (
        "<li class='near-option-item " + (isSelected ? "selected" : "") + "' role='option' aria-selected='" + String(isSelected) + "' data-loc-type='" + item.type + "' data-district='" + escapeHtml(item.district) + "' data-town='" + escapeHtml(item.town) + "' tabindex='0'>" +
          "<span class='near-option-main'>" +
            lucideIcon(item.type === "district" ? "globe" : "map-pin", "icon-xs") +
            "<span class='near-option-title'>" + highlightMatchedText(item.title, q) + "</span>" +
          "</span>" +
          "<span class='near-option-meta'>" + escapeHtml(item.meta) + "</span>" +
        "</li>"
      );
    }).join("");

    bindNearOptionClicks(list);
    refreshIcons();
  }

  function bindNearOptionClicks(list) {
    list.querySelectorAll(".near-option-item").forEach(function (li) {
      function selectItem() {
        const type = li.getAttribute("data-loc-type");
        const district = li.getAttribute("data-district") || "";
        const town = li.getAttribute("data-town") || "";
        applyManualNearLocation(type, district, town);
      }
      li.addEventListener("click", selectItem);
      li.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectItem();
        }
      });
    });
  }

  function applyManualNearLocation(type, district, town) {
    const gpsStatus = document.getElementById("gpsStatusText");
    if (gpsStatus) gpsStatus.textContent = "";

    if (type === "town" && town) {
      state.locationMode = "town";
      state.selectedDistrict = district;
      state.selectedTown = town;
      state.referenceCoords = TOWN_COORDS[town] || DISTRICT_COORDS[district] || { lat: 6.9271, lng: 79.8612 };
      showToast("Showing nearest spots for " + town + ", " + district + ".");
      trackGA4Event("near_select_town", { district: district, town: town });
    } else if (district) {
      state.locationMode = "district";
      state.selectedDistrict = district;
      state.selectedTown = "";
      state.referenceCoords = DISTRICT_COORDS[district] || { lat: 6.9271, lng: 79.8612 };
      showToast("Showing nearest spots in " + district + " District.");
      trackGA4Event("near_select_district", { district: district });
    }

    state.activeFilter = "nearest";
    state.activeDishFilter = "nearest";
    syncFilterChipActiveStates();
    updateLocationUI();
    closeNearModal();
    renderDiscovery();
  }

  function clearNearLocation(silent) {
    state.locationMode = "all";
    state.selectedDistrict = "";
    state.selectedTown = "";
    state.referenceCoords = null;
    if (state.activeFilter === "nearest") state.activeFilter = "all";
    if (state.activeDishFilter === "nearest") state.activeDishFilter = "all";

    const gpsStatus = document.getElementById("gpsStatusText");
    if (gpsStatus) gpsStatus.textContent = "";

    syncFilterChipActiveStates();
    updateLocationUI();
    closeNearModal();
    renderDiscovery();
    if (!silent) showToast("Location cleared — showing all 25 districts.");
  }

  function requestUserLocation() {
    const statusEl = document.getElementById("gpsStatusText");
    const gpsBtn = document.getElementById("gpsBtn");
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = "GPS is not supported by this browser.";
      return;
    }
    if (statusEl) statusEl.textContent = "Detecting your current GPS location...";
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        state.locationMode = "gps";
        state.selectedDistrict = "";
        state.selectedTown = "";
        state.referenceCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        if (gpsBtn) gpsBtn.classList.add("active");
        if (statusEl) {
          statusEl.textContent = "GPS active (" + state.referenceCoords.lat.toFixed(3) + ", " + state.referenceCoords.lng.toFixed(3) + ") — Nearest sorting enabled.";
        }
        state.activeFilter = "nearest";
        state.activeDishFilter = "nearest";
        syncFilterChipActiveStates();
        updateLocationUI();
        closeNearModal();
        renderDiscovery();
        showToast("GPS active! Sorted by nearest to your location.");
        trackGA4Event("gps_enabled", {});
      },
      function () {
        state.locationMode = "gps";
        state.selectedDistrict = "";
        state.selectedTown = "";
        state.referenceCoords = { lat: 6.9061, lng: 79.8522 };
        if (gpsBtn) gpsBtn.classList.add("active");
        if (statusEl) {
          statusEl.textContent = "GPS permission blocked — previewing Nearest from Colombo 03.";
        }
        state.activeFilter = "nearest";
        state.activeDishFilter = "nearest";
        syncFilterChipActiveStates();
        updateLocationUI();
        closeNearModal();
        renderDiscovery();
        showToast("GPS blocked — previewing Nearest from Colombo 03.");
      },
      { enableHighAccuracy: false, timeout: 7000 }
    );
  }

  function syncFilterChipActiveStates() {
    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-filter") === state.activeFilter);
    });
    document.querySelectorAll(".dish-filter-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-dish-filter") === state.activeDishFilter);
    });
  }

  function setFilter(filterKey) {
    state.activeFilter = filterKey;
    syncFilterChipActiveStates();
    renderDiscovery();
  }

  function setDishFilter(filterKey) {
    state.activeDishFilter = filterKey;
    syncFilterChipActiveStates();
    renderDiscovery();
  }

  function setUnifiedSearchTab(tabKey) {
    state.searchTab = tabKey;
    document.querySelectorAll(".unified-tab").forEach(function (tab) {
      const active = tab.getAttribute("data-search-tab") === tabKey;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderDiscovery();
  }

  function updateClearKeywordBtn() {
    const btn = document.getElementById("clearKeywordBtn");
    if (btn) btn.hidden = state.keyword.trim() === "";
  }

  function getScopedShopsWithDistance() {
    const activeShops = state.shops.filter(function (s) { return s.status === "active"; }).map(function (s) {
      const copy = Object.assign({}, s);
      if (state.referenceCoords && typeof s.lat === "number" && typeof s.lng === "number") {
        copy.distanceKm = haversineKm(state.referenceCoords.lat, state.referenceCoords.lng, s.lat, s.lng);
      } else {
        copy.distanceKm = null;
      }
      return copy;
    });

    if (state.locationMode === "town" && state.selectedTown) {
      const exactTown = activeShops.filter(function (s) { return s.town === state.selectedTown; });
      if (exactTown.length > 0) {
        return { shops: exactTown, scopeNote: "in " + state.selectedTown + ", " + state.selectedDistrict };
      }
      const sameDistrict = activeShops.filter(function (s) { return s.district === state.selectedDistrict; });
      if (sameDistrict.length > 0) {
        return {
          shops: sameDistrict,
          scopeNote: "nearest spots near " + state.selectedTown + " (" + state.selectedDistrict + " District)"
        };
      }
      return {
        shops: activeShops,
        scopeNote: "nearest spots across Sri Lanka to " + state.selectedTown + ", " + state.selectedDistrict
      };
    }

    if (state.locationMode === "district" && state.selectedDistrict) {
      const exactDistrict = activeShops.filter(function (s) { return s.district === state.selectedDistrict; });
      if (exactDistrict.length > 0) {
        return { shops: exactDistrict, scopeNote: "in " + state.selectedDistrict + " District" };
      }
      return {
        shops: activeShops,
        scopeNote: "nearest spots across Sri Lanka to " + state.selectedDistrict + " District"
      };
    }

    if (state.locationMode === "gps") {
      return { shops: activeShops, scopeNote: "nearest to your GPS location" };
    }

    return { shops: activeShops, scopeNote: "across all 25 Districts in Sri Lanka" };
  }

  function applyRestaurantFilters(list, keywordQuery) {
    let filtered = list.slice();
    if (keywordQuery) {
      filtered = filtered.filter(function (s) {
        const shopScore = Math.max(
          scoreMatch(keywordQuery, s.name),
          scoreMatch(keywordQuery, s.district),
          scoreMatch(keywordQuery, s.town),
          scoreMatch(keywordQuery, s.address)
        );
        const menuScore = (s.menu || []).reduce(function (best, m) {
          return Math.max(best, scoreMatch(keywordQuery, m.name), scoreMatch(keywordQuery, m.category));
        }, 0);
        return Math.max(shopScore, menuScore) > 0;
      });
    }

    if (state.activeFilter === "budget") {
      filtered = filtered.filter(function (s) { return s.budgetTier === "budget"; });
    } else if (state.activeFilter === "most_viewed") {
      filtered.sort(function (a, b) { return (b.viewCount || 0) - (a.viewCount || 0); });
    } else if (state.activeFilter === "top_rated") {
      filtered.sort(function (a, b) { return (b.googleRating || 0) - (a.googleRating || 0); });
    } else if (state.activeFilter === "nearest" && state.referenceCoords) {
      filtered.sort(function (a, b) {
        return (a.distanceKm !== null ? a.distanceKm : 9999) - (b.distanceKm !== null ? b.distanceKm : 9999);
      });
    }
    return filtered;
  }

  function collectDishItems(shopsList, keywordQuery, categoryFilter) {
    const items = [];
    shopsList.forEach(function (shop) {
      (shop.menu || []).forEach(function (dish) {
        if (categoryFilter && categoryFilter !== "all" && dish.category !== categoryFilter) {
          return;
        }
        if (keywordQuery) {
          const matchScore = Math.max(
            scoreMatch(keywordQuery, dish.name),
            scoreMatch(keywordQuery, dish.category),
            scoreMatch(keywordQuery, dish.description),
            scoreMatch(keywordQuery, shop.name),
            scoreMatch(keywordQuery, shop.district),
            scoreMatch(keywordQuery, shop.town)
          );
          if (matchScore <= 0) return;
        }
        items.push({
          dish: dish,
          shop: shop
        });
      });
    });

    if (state.activeDishFilter === "price_asc") {
      items.sort(function (a, b) { return a.dish.normalPrice - b.dish.normalPrice; });
    } else if (state.activeDishFilter === "top_rated") {
      items.sort(function (a, b) { return (b.shop.googleRating || 0) - (a.shop.googleRating || 0); });
    } else if (state.activeDishFilter === "nearest" && state.referenceCoords) {
      items.sort(function (a, b) {
        return (a.shop.distanceKm !== null ? a.shop.distanceKm : 9999) - (b.shop.distanceKm !== null ? b.shop.distanceKm : 9999);
      });
    }
    return items;
  }

  function renderRestaurantCardHtml(shop) {
    const distanceBadge = shop.distanceKm !== null
      ? "<span class='badge badge-distance'>" + lucideIcon("map-pin", "icon-xs") + "<span>~" + shop.distanceKm.toFixed(1) + " km away</span></span>"
      : "";
    const budgetBadge = shop.budgetTier === "budget"
      ? "<span class='badge badge-budget'>" + lucideIcon("wallet", "icon-xs") + "<span>Budget-Friendly</span></span>"
      : "";
    const ratingBadge = shop.googleRating
      ? "<span class='badge badge-google' title='Google Rating (non-binding reference)'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>Google " + shop.googleRating.toFixed(1) + "</span></span>"
      : "";

    return (
      "<article class='shop-card glass-surface' data-shop-id='" + escapeHtml(shop.id) + "' tabindex='0'>" +
        "<div class='shop-img-wrap'>" +
          "<img class='shop-img' src='" + escapeHtml(shop.image) + "' alt='" + escapeHtml(shop.name) + "' loading='lazy' data-remote-fallback='" + escapeHtml(shop.remoteFallback || "") + "' data-svg-title='" + escapeHtml(shop.name) + "' />" +
          "<div class='card-badges-top'>" + ratingBadge + budgetBadge + "</div>" +
          distanceBadge +
        "</div>" +
        "<div class='shop-body'>" +
          "<h3 class='shop-name'>" + escapeHtml(shop.name) + "</h3>" +
          "<p class='shop-location'>" + lucideIcon("map-pin", "icon-xs") + "<span>" + escapeHtml(shop.town) + ", " + escapeHtml(shop.district) + " • " + escapeHtml(shop.address) + "</span></p>" +
          "<p class='shop-hours'>" + lucideIcon("clock", "icon-xs") + "<span>" + escapeHtml(shop.hours) + "<span class='poya-note'>* Special / Poya day hours follow Terms &amp; Conditions</span></span></p>" +
          "<div class='shop-footer'>" +
            "<span class='view-count-pill'>" + lucideIcon("eye", "icon-xs") + "<span>" + Number(shop.viewCount || 0).toLocaleString() + " views</span></span>" +
            "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='maps-chip' data-stop-card='true'>" + lucideIcon("map", "icon-xs") + "<span>Google Maps</span>" + lucideIcon("external-link", "icon-xs") + "</a>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderDishCardHtml(entry) {
    const dish = entry.dish;
    const shop = entry.shop;
    const distanceBadge = shop.distanceKm !== null
      ? "<span class='badge badge-distance'>" + lucideIcon("map-pin", "icon-xs") + "<span>~" + shop.distanceKm.toFixed(1) + " km away</span></span>"
      : "";
    const ratingBadge = shop.googleRating
      ? "<span class='badge badge-google' title='Google Rating (non-binding reference)'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>Google " + shop.googleRating.toFixed(1) + "</span></span>"
      : "";
    const catBadge = "<span class='badge badge-category'>" + escapeHtml(dish.category) + "</span>";

    return (
      "<article class='dish-result-card glass-surface' data-shop-id='" + escapeHtml(shop.id) + "' data-item-id='" + escapeHtml(dish.id) + "' tabindex='0'>" +
        "<div class='shop-img-wrap'>" +
          "<img class='shop-img' src='" + escapeHtml(dish.image) + "' alt='" + escapeHtml(dish.name) + "' loading='lazy' data-remote-fallback='" + escapeHtml(dish.remoteFallback || "") + "' data-svg-title='" + escapeHtml(dish.name) + "' />" +
          "<div class='card-badges-top'>" + catBadge + ratingBadge + "</div>" +
          distanceBadge +
        "</div>" +
        "<div class='shop-body'>" +
          "<h3 class='shop-name'>" + escapeHtml(dish.name) + "</h3>" +
          "<p class='dish-shop-subtitle'>" + lucideIcon("store", "icon-xs") + "<span>" + escapeHtml(shop.name) + "</span></p>" +
          "<p class='shop-location'>" + lucideIcon("map-pin", "icon-xs") + "<span>" + escapeHtml(shop.town) + ", " + escapeHtml(shop.district) + "</span></p>" +
          "<div class='price-variants'>" +
            "<span class='price-pill'>Normal: <strong>" + formatLKR(dish.normalPrice) + "</strong></span>" +
            "<span class='price-pill'>Full: <strong>" + formatLKR(dish.fullPrice) + "</strong></span>" +
          "</div>" +
          "<div class='shop-footer'>" +
            "<span class='view-count-pill'>Tap for details &amp; full menu</span>" +
            "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='maps-chip' data-stop-card='true'>" + lucideIcon("map", "icon-xs") + "<span>Maps</span>" + lucideIcon("external-link", "icon-xs") + "</a>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function bindGridCardEvents(grid) {
    grid.querySelectorAll(".shop-card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        openRestaurantMenu(card.getAttribute("data-shop-id"));
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openRestaurantMenu(card.getAttribute("data-shop-id"));
        }
      });
    });

    grid.querySelectorAll(".dish-result-card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        openItemBlurModal(card.getAttribute("data-shop-id"), card.getAttribute("data-item-id"), true);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItemBlurModal(card.getAttribute("data-shop-id"), card.getAttribute("data-item-id"), true);
        }
      });
    });
  }

  function renderDiscovery() {
    const grid = document.getElementById("discoveryGrid");
    const empty = document.getElementById("emptyState");
    const countEl = document.getElementById("resultsCount");
    const summaryEl = document.getElementById("activeLocationSummary");
    const resetBtn = document.getElementById("resetAllFiltersBtn");
    const unifiedTabs = document.getElementById("unifiedSearchTabs");
    const dishBar = document.getElementById("dishExplorerBar");
    const restFilterRow = document.getElementById("restaurantFilterRow");
    const dishFilterRow = document.getElementById("dishFilterRow");
    if (!grid || !empty) return;

    const q = state.keyword.trim().toLowerCase();
    const isSearching = q.length > 0;
    const scoped = getScopedShopsWithDistance();
    const scopedShops = scoped.shops;
    const scopeNote = scoped.scopeNote;

    const hasFilters = Boolean(
      state.locationMode !== "all" ||
      isSearching ||
      state.activeFilter !== "all" ||
      state.activeDishFilter !== "all" ||
      state.selectedDishCategory !== "all"
    );
    if (resetBtn) resetBtn.hidden = !hasFilters;

    // 1. Search-First Unified Smart Search (Food, Restaurant, or City/Town)
    if (isSearching) {
      if (unifiedTabs) unifiedTabs.hidden = false;
      if (dishBar) dishBar.hidden = true;

      const matchingShops = applyRestaurantFilters(scopedShops, q);
      const matchingDishes = collectDishItems(scopedShops, q, "all");

      const cAll = document.getElementById("countAllMatches");
      const cDish = document.getElementById("countDishMatches");
      const cShop = document.getElementById("countShopMatches");
      if (cAll) cAll.textContent = String(matchingDishes.length + matchingShops.length);
      if (cDish) cDish.textContent = String(matchingDishes.length);
      if (cShop) cShop.textContent = String(matchingShops.length);

      if (restFilterRow) restFilterRow.hidden = state.searchTab === "dishes";
      if (dishFilterRow) dishFilterRow.hidden = state.searchTab !== "dishes";

      let html = "";
      let totalShown = 0;

      if (state.searchTab === "all") {
        if (matchingShops.length > 0) {
          html += "<div class='discovery-group-header'><h3>" + lucideIcon("store", "icon-sm") + "<span>Matching Restaurants &amp; Locations</span></h3><span>" + matchingShops.length + " spots</span></div>";
          html += matchingShops.map(renderRestaurantCardHtml).join("");
          totalShown += matchingShops.length;
        }
        if (matchingDishes.length > 0) {
          html += "<div class='discovery-group-header'><h3>" + lucideIcon("utensils-crossed", "icon-sm") + "<span>Matching Dishes</span></h3><span>" + matchingDishes.length + " dishes</span></div>";
          html += matchingDishes.map(renderDishCardHtml).join("");
          totalShown += matchingDishes.length;
        }
      } else if (state.searchTab === "dishes") {
        html = matchingDishes.map(renderDishCardHtml).join("");
        totalShown = matchingDishes.length;
      } else {
        html = matchingShops.map(renderRestaurantCardHtml).join("");
        totalShown = matchingShops.length;
      }

      if (countEl) {
        countEl.textContent = totalShown + " search match" + (totalShown === 1 ? "" : "es") + " for \"" + state.keyword.trim() + "\"";
      }
      if (summaryEl) summaryEl.textContent = "Showing dishes, restaurants & towns " + scopeNote;

      if (totalShown === 0) {
        grid.innerHTML = "";
        empty.hidden = false;
        refreshIcons();
        return;
      }

      empty.hidden = true;
      grid.innerHTML = html;
      bindImageFallbacks(grid);
      bindGridCardEvents(grid);
      refreshIcons();
      return;
    }

    // 2. Non-search Exploration Mode (Restaurants vs Food / Dish)
    if (unifiedTabs) unifiedTabs.hidden = true;

    if (state.exploreMode === "dishes") {
      if (dishBar) dishBar.hidden = false;
      if (restFilterRow) restFilterRow.hidden = true;
      if (dishFilterRow) dishFilterRow.hidden = false;

      const dishEntries = collectDishItems(scopedShops, "", state.selectedDishCategory);

      if (countEl) {
        countEl.textContent = dishEntries.length + (dishEntries.length === 1 ? " dish found" : " dishes found");
      }
      if (summaryEl) {
        const catText = state.selectedDishCategory === "all" ? "All Sri Lankan Dishes" : state.selectedDishCategory;
        summaryEl.textContent = "Exploring " + catText + " " + scopeNote;
      }

      if (dishEntries.length === 0) {
        grid.innerHTML = "";
        empty.hidden = false;
        refreshIcons();
        return;
      }

      empty.hidden = true;
      grid.innerHTML = dishEntries.map(renderDishCardHtml).join("");
      bindImageFallbacks(grid);
      bindGridCardEvents(grid);
      refreshIcons();
      return;
    }

    // Default: Explore by Restaurant / Hotel
    if (dishBar) dishBar.hidden = true;
    if (restFilterRow) restFilterRow.hidden = false;
    if (dishFilterRow) dishFilterRow.hidden = true;

    const list = applyRestaurantFilters(scopedShops, "");
    if (countEl) {
      countEl.textContent = list.length + (list.length === 1 ? " restaurant found" : " restaurants found");
    }
    if (summaryEl) {
      summaryEl.textContent = "Showing restaurants " + scopeNote;
    }

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      refreshIcons();
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list.map(renderRestaurantCardHtml).join("");
    bindImageFallbacks(grid);
    bindGridCardEvents(grid);
    refreshIcons();
  }

  function trackRestaurantView(shopId) {
    const shop = state.shops.find(function (s) { return s.id === shopId; });
    if (!shop) return;
    if (!state.sessionViewedIds.has(shopId)) {
      state.sessionViewedIds.add(shopId);
      saveSessionViews();
      shop.viewCount = (shop.viewCount || 0) + 1;
      trackGA4Event("view_restaurant", {
        shop_id: shopId,
        shop_name: shop.name,
        district: shop.district
      });
      renderDiscovery();
    }
  }

  function openRestaurantMenu(shopId) {
    const shop = state.shops.find(function (s) { return s.id === shopId; });
    if (!shop) return;
    trackRestaurantView(shopId);

    const modal = document.getElementById("menuModal");
    const body = document.getElementById("menuModalBody");
    if (!modal || !body) return;

    const normalizedPhone = normalizeSriLankanPhone(shop.phone);
    const phoneDisplay = formatDisplayPhone(shop.phone);

    const itemsHtml = (shop.menu || []).map(function (item) {
      return (
        "<div class='menu-item-card' data-shop-id='" + escapeHtml(shop.id) + "' data-item-id='" + escapeHtml(item.id) + "' role='button' tabindex='0'>" +
          "<img class='menu-item-thumb' src='" + escapeHtml(item.image) + "' alt='" + escapeHtml(item.name) + "' data-remote-fallback='" + escapeHtml(item.remoteFallback || "") + "' data-svg-title='" + escapeHtml(item.name) + "' />" +
          "<div class='menu-item-info'>" +
            "<div>" +
              "<h4 class='menu-item-name'>" + escapeHtml(item.name) + "</h4>" +
              "<p class='menu-item-desc'>" + escapeHtml(item.description) + "</p>" +
            "</div>" +
            "<div class='price-variants'>" +
              "<span class='price-pill'>Normal: <strong>" + formatLKR(item.normalPrice) + "</strong></span>" +
              "<span class='price-pill'>Full: <strong>" + formatLKR(item.fullPrice) + "</strong></span>" +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    body.innerHTML =
      "<div class='menu-shop-hero'>" +
        "<img class='menu-shop-cover' src='" + escapeHtml(shop.image) + "' alt='" + escapeHtml(shop.name) + "' data-remote-fallback='" + escapeHtml(shop.remoteFallback || "") + "' data-svg-title='" + escapeHtml(shop.name) + "' />" +
        "<div>" +
          "<h2 id='menuModalTitle' style='margin:0 0 6px;font-family:var(--font-display);'>" + escapeHtml(shop.name) + "</h2>" +
          "<p class='shop-location'>" + lucideIcon("map-pin", "icon-xs") + "<span>" + escapeHtml(shop.address) + " (" + escapeHtml(shop.town) + ", " + escapeHtml(shop.district) + ")</span></p>" +
          "<div class='menu-shop-meta'>" +
            (shop.googleRating ? "<span class='badge badge-google'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>Google " + shop.googleRating.toFixed(1) + " (Ref)</span></span>" : "") +
            "<span class='price-pill'>" + lucideIcon("eye", "icon-xs") + "<span>" + Number(shop.viewCount || 0).toLocaleString() + " views</span></span>" +
            "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='maps-chip'>" + lucideIcon("map", "icon-xs") + "<span>Google Maps</span>" + lucideIcon("external-link", "icon-xs") + "</a>" +
            (normalizedPhone ? "<a href='tel:" + escapeHtml(normalizedPhone) + "' class='maps-chip'>" + lucideIcon("phone", "icon-xs") + "<span>" + escapeHtml(phoneDisplay) + "</span></a>" : "") +
          "</div>" +
          "<p class='shop-hours'>" + lucideIcon("clock", "icon-xs") + "<span>General Hours: " + escapeHtml(shop.hours) + " — <em>Special / Poya day hours follow Terms &amp; Conditions.</em></span></p>" +
        "</div>" +
      "</div>" +
      "<h3 style='margin:0 0 12px;font-family:var(--font-display);font-size:1.05rem;'>Menu Items (Tap a dish for details)</h3>" +
      "<div class='menu-list'>" + itemsHtml + "</div>";

    bindImageFallbacks(body);

    body.querySelectorAll(".menu-item-card").forEach(function (el) {
      el.addEventListener("click", function () {
        openItemBlurModal(el.getAttribute("data-shop-id"), el.getAttribute("data-item-id"), false);
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItemBlurModal(el.getAttribute("data-shop-id"), el.getAttribute("data-item-id"), false);
        }
      });
    });

    modal.hidden = false;
    refreshIcons();
  }

  function openItemBlurModal(shopId, itemId, includeShopLink) {
    const shop = state.shops.find(function (s) { return s.id === shopId; });
    if (!shop) return;
    const item = (shop.menu || []).find(function (m) { return m.id === itemId; });
    if (!item) return;

    const modal = document.getElementById("itemModal");
    const body = document.getElementById("itemModalBody");
    if (!modal || !body) return;

    const normalizedPhone = normalizeSriLankanPhone(shop.phone);
    trackGA4Event("view_menu_item", { shop_id: shopId, item_name: item.name });

    const shopSummaryHtml = includeShopLink
      ? "<div class='item-shop-summary'>" +
          "<strong class='item-shop-title'>" + lucideIcon("store", "icon-xs") + "<span>" + escapeHtml(shop.name) + "</span></strong>" +
          "<div class='item-shop-submeta'>" +
            "<span>" + lucideIcon("map-pin", "icon-xs") + escapeHtml(shop.town) + ", " + escapeHtml(shop.district) + "</span>" +
            "<span>" + lucideIcon("clock", "icon-xs") + escapeHtml(shop.hours) + "</span>" +
          "</div>" +
          "<button type='button' id='itemViewShopMenuBtn' class='link-btn' style='margin-top:6px;padding:0;'><span>View Full Restaurant Menu</span>" + lucideIcon("arrow-right", "icon-xs") + "</button>" +
        "</div>"
      : "";

    body.innerHTML =
      "<img class='item-popup-img' src='" + escapeHtml(item.image) + "' alt='" + escapeHtml(item.name) + "' data-remote-fallback='" + escapeHtml(item.remoteFallback || "") + "' data-svg-title='" + escapeHtml(item.name) + "' />" +
      "<div class='item-popup-body'>" +
        "<span class='time-mood-pill' style='margin-bottom:8px;'>" + lucideIcon("utensils", "icon-xs") + "<span>" + escapeHtml(item.category) + "</span></span>" +
        "<h3 id='itemModalTitle' style='margin:0 0 6px;font-family:var(--font-display);font-size:1.25rem;'>" + escapeHtml(item.name) + "</h3>" +
        "<p style='margin:0;color:var(--text-secondary);font-size:0.9rem;'>" + escapeHtml(item.description) + "</p>" +
        shopSummaryHtml +
        "<div class='variant-selector'>" +
          "<button type='button' class='variant-box selected' data-size='normal'>" +
            "<small>Normal Portion</small>" +
            "<strong>" + formatLKR(item.normalPrice) + "</strong>" +
          "</button>" +
          "<button type='button' class='variant-box' data-size='full'>" +
            "<small>Full Portion</small>" +
            "<strong>" + formatLKR(item.fullPrice) + "</strong>" +
          "</button>" +
        "</div>" +
        "<div style='display:flex;gap:10px;flex-wrap:wrap;'>" +
          "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='btn btn-primary' style='flex:1;'>" + lucideIcon("navigation", "icon-sm") + "<span>Directions</span></a>" +
          (normalizedPhone ? "<a href='tel:" + escapeHtml(normalizedPhone) + "' class='btn btn-glass'>" + lucideIcon("phone", "icon-sm") + "<span>Call Shop</span></a>" : "") +
          "<button type='button' id='itemPopupDoneBtn' class='btn btn-outline'>Close</button>" +
        "</div>" +
      "</div>";

    bindImageFallbacks(body);

    body.querySelectorAll(".variant-box").forEach(function (box) {
      box.addEventListener("click", function () {
        body.querySelectorAll(".variant-box").forEach(function (b) { b.classList.remove("selected"); });
        box.classList.add("selected");
        trackGA4Event("select_portion", { item_name: item.name, size: box.getAttribute("data-size") });
      });
    });

    const viewShopBtn = document.getElementById("itemViewShopMenuBtn");
    if (viewShopBtn) {
      viewShopBtn.addEventListener("click", function () {
        modal.hidden = true;
        openRestaurantMenu(shop.id);
      });
    }

    const doneBtn = document.getElementById("itemPopupDoneBtn");
    if (doneBtn) doneBtn.addEventListener("click", function () { modal.hidden = true; });

    modal.hidden = false;
    refreshIcons();
  }

  function resetAllFilters() {
    state.keyword = "";
    state.selectedDishCategory = "all";
    state.searchTab = "all";
    state.activeFilter = "all";
    state.activeDishFilter = "all";

    const kInput = document.getElementById("keywordSearch");
    if (kInput) kInput.value = "";
    updateClearKeywordBtn();
    closeSearchSuggestions();
    renderDishSelectorChips();
    clearNearLocation(true);
    setUnifiedSearchTab("all");
  }

  function bindGlobalEvents() {
    const kInput = document.getElementById("keywordSearch");
    const kClear = document.getElementById("clearKeywordBtn");
    const searchWrap = document.getElementById("searchAutocompleteWrap");

    if (kInput) {
      kInput.addEventListener("input", function () {
        state.keyword = kInput.value;
        updateClearKeywordBtn();
        renderSearchSuggestions(kInput.value);
        renderDiscovery();
      });

      kInput.addEventListener("focus", function () {
        if (kInput.value.trim()) {
          renderSearchSuggestions(kInput.value);
        }
      });

      kInput.addEventListener("keydown", function (e) {
        const list = document.getElementById("searchSuggestions");
        const isOpen = list && !list.hidden && state.currentSuggestions.length > 0;

        if (e.key === "ArrowDown" && isOpen) {
          e.preventDefault();
          highlightActiveSuggestion(state.activeSuggestionIdx + 1);
          return;
        }
        if (e.key === "ArrowUp" && isOpen) {
          e.preventDefault();
          highlightActiveSuggestion(
            state.activeSuggestionIdx <= 0 ? state.currentSuggestions.length - 1 : state.activeSuggestionIdx - 1
          );
          return;
        }
        if (e.key === "Enter") {
          if (isOpen && state.activeSuggestionIdx >= 0) {
            e.preventDefault();
            applySearchSuggestion(state.currentSuggestions[state.activeSuggestionIdx]);
            return;
          }
          closeSearchSuggestions();
          if (kInput.value.trim()) {
            const discovery = document.getElementById("discoverySection");
            if (discovery) discovery.scrollIntoView({ behavior: "smooth" });
          }
          return;
        }
        if (e.key === "Escape" && isOpen) {
          e.stopPropagation();
          closeSearchSuggestions();
        }
      });
    }

    if (kClear) {
      kClear.addEventListener("click", function () {
        state.keyword = "";
        if (kInput) {
          kInput.value = "";
          kInput.focus();
        }
        updateClearKeywordBtn();
        closeSearchSuggestions();
        renderDiscovery();
      });
    }

    document.addEventListener("click", function (e) {
      if (searchWrap && !searchWrap.contains(e.target)) {
        closeSearchSuggestions();
      }
    });

    const modeRestBtn = document.getElementById("modeRestaurantsBtn");
    const modeDishBtn = document.getElementById("modeDishesBtn");
    if (modeRestBtn) modeRestBtn.addEventListener("click", function () { setExploreMode("restaurants", true); });
    if (modeDishBtn) modeDishBtn.addEventListener("click", function () { setExploreMode("dishes", true); });

    const openNearModeBtn = document.getElementById("openNearFromModeBtn");
    if (openNearModeBtn) openNearModeBtn.addEventListener("click", openNearModal);

    document.querySelectorAll(".unified-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        setUnifiedSearchTab(tab.getAttribute("data-search-tab") || "all");
      });
    });

    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const key = chip.getAttribute("data-filter");
        if (key === "nearest") {
          openNearModal();
          return;
        }
        setFilter(key);
      });
    });

    document.querySelectorAll(".dish-filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const key = chip.getAttribute("data-dish-filter");
        if (key === "nearest") {
          openNearModal();
          return;
        }
        setDishFilter(key);
      });
    });

    // Near Modal & Combined District/Town Searchable Combobox
    const nearModal = document.getElementById("nearModal");
    const closeNearBtn = document.getElementById("closeNearModal");
    const gpsBtn = document.getElementById("gpsBtn");
    const nearSearchInput = document.getElementById("nearLocationSearch");
    const clearNearSearchBtn = document.getElementById("clearNearSearchBtn");
    const clearNearLocBtn = document.getElementById("clearNearLocationBtn");

    if (closeNearBtn) closeNearBtn.addEventListener("click", closeNearModal);
    if (nearModal) {
      nearModal.addEventListener("click", function (e) {
        if (e.target === nearModal) closeNearModal();
      });
    }
    if (gpsBtn) gpsBtn.addEventListener("click", requestUserLocation);

    if (nearSearchInput) {
      nearSearchInput.addEventListener("input", function () {
        if (clearNearSearchBtn) clearNearSearchBtn.hidden = nearSearchInput.value.trim() === "";
        renderNearComboboxOptions(nearSearchInput.value);
      });
    }
    if (clearNearSearchBtn && nearSearchInput) {
      clearNearSearchBtn.addEventListener("click", function () {
        nearSearchInput.value = "";
        clearNearSearchBtn.hidden = true;
        renderNearComboboxOptions("");
        nearSearchInput.focus();
      });
    }
    if (clearNearLocBtn) {
      clearNearLocBtn.addEventListener("click", function () { clearNearLocation(false); });
    }

    ["resetAllFiltersBtn", "emptyResetBtn"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", resetAllFilters);
    });

    const closeMenu = document.getElementById("closeMenuModal");
    const menuModal = document.getElementById("menuModal");
    if (closeMenu && menuModal) closeMenu.addEventListener("click", function () { menuModal.hidden = true; });
    if (menuModal) menuModal.addEventListener("click", function (e) { if (e.target === menuModal) menuModal.hidden = true; });

    const closeItem = document.getElementById("closeItemModal");
    const itemModal = document.getElementById("itemModal");
    if (closeItem && itemModal) closeItem.addEventListener("click", function () { itemModal.hidden = true; });
    if (itemModal) itemModal.addEventListener("click", function (e) { if (e.target === itemModal) itemModal.hidden = true; });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (itemModal && !itemModal.hidden) { itemModal.hidden = true; return; }
        if (nearModal && !nearModal.hidden) { closeNearModal(); return; }
        if (menuModal && !menuModal.hidden) { menuModal.hidden = true; return; }
        closeSearchSuggestions();
      }
    });
  }

  function init() {
    state.shops = SAMPLE_RESTAURANTS.map(function (s) { return Object.assign({}, s); });
    loadSessionViews();
    initTheme();
    initHeaderScrollAndDrawer();
    bindImageFallbacks(document);
    applyTimeOfDayContext();
    renderDishSelectorChips();
    updateLocationUI();
    bindGlobalEvents();
    renderDiscovery();
    refreshIcons();
    trackGA4Event("page_view", { page_title: "CeylonTable Home" });
  }

  window.CeylonTable = {
    SRI_LANKA_LOCATIONS: SRI_LANKA_LOCATIONS,
    normalizeSriLankanPhone: normalizeSriLankanPhone,
    formatDisplayPhone: formatDisplayPhone,
    isValidGmail: isValidGmail,
    isStrongPassword: isStrongPassword,
    escapeHtml: escapeHtml,
    formatLKR: formatLKR,
    showToast: showToast,
    trackGA4Event: trackGA4Event,
    lucideIcon: lucideIcon,
    refreshIcons: refreshIcons
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();