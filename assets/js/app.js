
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
          aliases: ["කොත්තු", "චීස් කොත්තු", "kottu"],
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
          aliases: ["බිරියානි", "biryani"],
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
          aliases: ["දැල්ලෝ", "ෆ්‍රයිඩ් රයිස්", "fried rice"],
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
          aliases: ["බත්", "රයිස් ඇන්ඩ් කරි", "rice and curry"],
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
          aliases: ["ඉඳිආප්ප", "කිරි හොදි"],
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
          aliases: ["ඉස්සෝ", "prawns"],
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
          aliases: ["ආප්ප", "බිත්තර ආප්ප", "hoppers"],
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
          aliases: ["කකුළු", "පිට්ටු", "crab"],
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
          aliases: ["තෝසේ", "dosai"],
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
          aliases: ["පොල් රොටි", "රොටි", "pol roti", "lunu miris"],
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
          aliases: ["කොත්තු", "kottu"],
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
          aliases: ["බත්", "rice and curry"],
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
          aliases: ["තේ", "රෝල්ස්", "tea"],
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
          aliases: ["ඉස්සෝ", "prawns"],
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
          aliases: ["ඌරු මස්", "බත්", "pork"],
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
          aliases: ["කිරිබත්", "කට්ට සම්බෝල", "kiribath"],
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
          aliases: ["ඇඹුල් තියල්", "මාළු", "fish"],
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
          aliases: ["මාළු", "fish"],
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
          aliases: ["තේ", "කට්ලට්", "tea"],
          description: "Single-estate high-grown Ceylon BOP tea paired with crispy spiced fish cutlets and mutton rolls.",
          normalPrice: 490,
          fullPrice: 820,
          image: "./assets/images/menu-snacks.jpg",
          remoteFallback: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
        }
      ]
    }
  ];

  const DISH_SUGGESTION_CONCEPTS = [
    { id: "Kottu", label: "Kottu", icon: "flame", aliases: ["kottu roti", "kotthu", "kott", "cheese kottu", "කොත්තු"] },
    { id: "Rice & Curry", label: "Rice & Curry", icon: "soup", aliases: ["rice and curry", "bath", "bath kade", "බත්", "රයිස් ඇන්ඩ් කරි"] },
    { id: "Seafood", label: "Seafood & Crab", icon: "fish", aliases: ["crab", "prawns", "cuttlefish", "fish", "කකුළු", "ඉස්සෝ"] },
    { id: "Biriyani", label: "Biriyani", icon: "chef-hat", aliases: ["biryani", "buriyani", "බිරියානි"] },
    { id: "Hoppers & Breakfast", label: "Hoppers & Kiribath", icon: "sunrise", aliases: ["appa", "hoppers", "string hoppers", "kiribath", "ආප්ප", "කිරිබත්", "ඉඳිආප්ප"] },
    { id: "Pol Roti", label: "Pol Roti & Dosai", icon: "disc", aliases: ["pol roti", "roti", "dosai", "parotta", "පොල් රොටි", "තෝසේ"] },
    { id: "Tea & Short Eats", label: "Tea & Short Eats", icon: "coffee", aliases: ["tea", "cutlet", "rolls", "short eats", "තේ"] }
  ];

  const TIME_OF_DAY_SHOWCASE_DISHES = {
    morning: [
      {
        alt: "Sri Lankan Milk Rice Kiribath",
        image: "./assets/images/menu-kiribath.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Steamed String Hoppers",
        image: "./assets/images/menu-stringhoppers.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Crispy Sri Lankan Hoppers",
        image: "./assets/images/menu-hoppers.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Coconut Pol Roti",
        image: "./assets/images/menu-polroti.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Ceylon Morning Tea and Coffee",
        image: "./assets/images/menu-morning-tea.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80"
      }
    ],
    lunch: [
      {
        alt: "Sri Lankan Rice and Curry",
        image: "./assets/images/menu-rice.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Spiced Biriyani",
        image: "./assets/images/menu-biriyani.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Traditional Lamprais",
        image: "./assets/images/menu-lamprais.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Wok Tossed Fried Rice",
        image: "./assets/images/menu-friedrice.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Pol Sambol and Curry Dish",
        image: "./assets/images/menu-curry.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=500&q=80"
      }
    ],
    evening: [
      {
        alt: "Hot Sri Lankan Kottu",
        image: "./assets/images/menu-kottu.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Crispy Egg Hoppers",
        image: "./assets/images/menu-egghoppers.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Evening Biriyani",
        image: "./assets/images/menu-biriyani.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "String Hoppers and Parotta",
        image: "./assets/images/menu-parotta.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80"
      },
      {
        alt: "Samosas and Short Eats",
        image: "./assets/images/menu-snacks.jpg",
        remoteFallback: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=80"
      }
    ]
  };

  const DEFAULT_MOST_VIEWED_LIMIT = 3;

  const STORAGE_KEYS = {
    THEME: "ceylontable_theme",
    VIEW_MODE: "ceylontable_view_mode",
    VIEWED_SHOPS: "ceylontable_session_viewed"
  };

  const state = {
    locationMode: "all",        // "all" | "gps" | "district" | "town"
    selectedDistrict: "",
    selectedTown: "",
    referenceCoords: null,
    searchTab: "all",           // "all" | "dishes" | "restaurants"
    activeFilter: "most_viewed",// default initial state displays only most-viewed restaurant(s)
    activeDishFilter: "all",
    viewMode: "large",          // "list" | "compact" | "large"
    keyword: "",
    activeSuggestionIdx: -1,
    currentSuggestions: [],
    shops: [],
    sessionViewedIds: new Set()
  };

  let preloaderStarted = false;

  /* Two decorative food loops share one engine:
       - mobile/tablet (< 920px): horizontal, in the hero content column
       - desktop (>= 920px): vertical arc along the hero's right edge
     Only the loop that matches the current viewport runs. */
  const DESKTOP_MQ = "(min-width: 920px)";

  const showcaseLoops = {
    mobile: {
      boxId: "heroMobileShowcase",
      trackId: "heroMobileTrack",
      axis: "x",
      arc: false,
      pauseMs: 1000,
      stepMs: 520,
      built: false,
      itemCount: 0,
      currentIdx: 0,
      phase: "pause",
      elapsedMs: 0
    },
    desktop: {
      boxId: "heroDesktopOrbit",
      trackId: "heroDesktopTrack",
      axis: "y",
      arc: true,
      pauseMs: 1200,
      stepMs: 640,
      built: false,
      itemCount: 0,
      currentIdx: 0,
      phase: "pause",
      elapsedMs: 0
    }
  };

  const showcaseRuntime = {
    rafId: null,
    lastFrameTs: 0,
    heroVisible: true,
    reducedMotion: false
  };

  /* MediaQueryList.addEventListener is missing on Safari < 14 (addListener is the old name). */
  function onMediaChange(mql, handler) {
    if (typeof mql.addEventListener === "function") mql.addEventListener("change", handler);
    else if (typeof mql.addListener === "function") mql.addListener(handler);
  }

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
      const payload = Object.assign({}, params || {});
      if (window.GA4_MEASUREMENT_ID) payload.send_to = window.GA4_MEASUREMENT_ID;
      window.gtag("event", eventName, payload);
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
    for (let i = 0; i <= la; i++) dp[i] = [i];
    for (let j = 0; j <= lb; j++) dp[0][j] = j;
    for (let i = 1; i <= la; i++) {
      for (let j = 1; j <= lb; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[la][lb];
  }

  function scoreMatch(rawQuery, targetText, extraAliases) {
    const q = String(rawQuery || "").trim().toLowerCase();
    const t = String(targetText || "").trim().toLowerCase();
    if (!q) return 0;

    if (t) {
      if (t === q) return 120;
      if (t.indexOf(q) === 0) return 105;

      const words = t.split(/[\s()\-&,]+/).filter(Boolean);
      for (let i = 0; i < words.length; i++) {
        if (words[i].indexOf(q) === 0) return 92;
      }
      if (t.indexOf(q) !== -1) return 80;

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

      if (pq.length >= 3) {
        const pWords = phoneticKey(t).split(" ").filter(Boolean);
        const maxEdits = pq.length >= 6 ? 2 : 1;
        for (let i = 0; i < pWords.length; i++) {
          const w = pWords[i];
          if (w.length >= pq.length - 1) {
            const prefixSlice = w.slice(0, Math.min(w.length, pq.length));
            const dist = editDistance(pq, prefixSlice);
            if (dist <= maxEdits && pq[0] === w[0]) return 62 - dist * 6;
            if (w.length <= pq.length + 2) {
              const fullDist = editDistance(pq, w);
              if (fullDist <= maxEdits && pq[0] === w[0]) return 58 - fullDist * 6;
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

  function scrollToSearchSection(shouldFocus) {
    const searchSec = document.getElementById("searchSection");
    const kInput = document.getElementById("keywordSearch");
    if (searchSec) {
      const rectTop = searchSec.getBoundingClientRect().top;
      const currentY = window.scrollY || window.pageYOffset || 0;
      const targetTop = currentY + rectTop;
      const scrollingDown = targetTop > currentY + 4;
      const header = document.getElementById("siteHeader");
      const headerHeight = !scrollingDown && header ? header.offsetHeight : 0;
      const desiredY = Math.max(0, targetTop - (headerHeight + 12));
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.scrollTo({
        top: desiredY,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
    if (shouldFocus && kInput) {
      setTimeout(function () {
        try {
          kInput.focus({ preventScroll: true });
        } catch (e) {
          kInput.focus();
        }
      }, 420);
    }
  }

  function initHeaderScrollAndDrawer() {
    const header = document.getElementById("siteHeader");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");

    function closeDrawer() {
      if (!drawer || !mobileBtn) return;
      drawer.hidden = true;
      mobileBtn.setAttribute("aria-expanded", "false");
    }

    const HIDE_THRESHOLD = 80;
    const TOP_SAFE_ZONE = 70;
    const SCROLL_DELTA_MIN = 5;
    let lastScrollY = Math.max(window.scrollY || window.pageYOffset || 0, 0);
    let isHidden = false;
    let scrollRafPending = false;

    function syncHeaderOnScroll() {
      scrollRafPending = false;
      if (!header) return;

      const rawY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const currentY = Math.min(Math.max(rawY, 0), maxScroll);
      const delta = currentY - lastScrollY;

      header.classList.toggle("scrolled", currentY > 24);

      if (Math.abs(delta) > 2 && drawer && !drawer.hidden) {
        closeDrawer();
      }

      if (currentY <= TOP_SAFE_ZONE) {
        if (isHidden) {
          isHidden = false;
          header.classList.remove("is-hidden");
        }
        lastScrollY = currentY;
        return;
      }

      if (delta > SCROLL_DELTA_MIN && currentY > HIDE_THRESHOLD) {
        if (!isHidden) {
          isHidden = true;
          header.classList.add("is-hidden");
        }
        lastScrollY = currentY;
      } else if (delta < -SCROLL_DELTA_MIN) {
        if (isHidden) {
          isHidden = false;
          header.classList.remove("is-hidden");
        }
        lastScrollY = currentY;
      }
    }

    function onHeaderScroll() {
      if (scrollRafPending) return;
      scrollRafPending = true;
      window.requestAnimationFrame(syncHeaderOnScroll);
    }

    window.addEventListener("scroll", onHeaderScroll, { passive: true });
    syncHeaderOnScroll();

    if (mobileBtn && drawer) {
      mobileBtn.addEventListener("click", function () {
        const willShow = drawer.hidden;
        drawer.hidden = !willShow;
        mobileBtn.setAttribute("aria-expanded", String(willShow));
      });
      onMediaChange(window.matchMedia("(min-width: 720px)"), function (e) {
        if (e.matches) closeDrawer();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !drawer.hidden) closeDrawer();
      });
      drawer.querySelectorAll("a.drawer-link").forEach(function (a) {
        a.addEventListener("click", function (e) {
          closeDrawer();
          if (a.getAttribute("href") === "#searchSection") {
            e.preventDefault();
            scrollToSearchSection(true);
          }
        });
      });
    }
  }

  /* Lock page scroll while any modal overlay is open (menu, item, near picker, owner portal). */
  function initModalScrollLock() {
    const overlays = Array.prototype.slice.call(document.querySelectorAll(".modal-overlay"));
    if (overlays.length === 0 || typeof window.MutationObserver !== "function") return;

    function sync() {
      const anyOpen = overlays.some(function (el) { return !el.hidden; });
      document.documentElement.style.overflow = anyOpen ? "hidden" : "";
    }
    const observer = new window.MutationObserver(sync);
    overlays.forEach(function (el) {
      observer.observe(el, { attributes: true, attributeFilter: ["hidden"] });
    });
    sync();
  }

  function renderThemeButtonIcon(theme) {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    toggle.innerHTML = lucideIcon(theme === "dark" ? "sun" : "moon", "icon-sm theme-icon");
    refreshIcons();
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.THEME);
    } catch (e) {}
    const theme = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    renderThemeButtonIcon(theme);

    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(STORAGE_KEYS.THEME, next);
        } catch (err) {}
        renderThemeButtonIcon(next);
      });
    }
  }

  const MOBILE_VIEW_MQ = "(max-width: 767px)";

  function getSavedViewMode() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.VIEW_MODE);
      if (saved === "list" || saved === "compact" || saved === "large") {
        return saved;
      }
    } catch (e) {}
    return null;
  }

  function initViewMode() {
    const mobileQuery = window.matchMedia(MOBILE_VIEW_MQ);
    const saved = getSavedViewMode();
    state.viewMode = saved || (mobileQuery.matches ? "list" : "large");
    applyViewModeUI();

    onMediaChange(mobileQuery, function (e) {
      if (getSavedViewMode()) return;
      state.viewMode = e.matches ? "list" : "large";
      applyViewModeUI();
    });
  }

  function setViewMode(mode) {
    if (mode !== "list" && mode !== "compact" && mode !== "large") return;
    state.viewMode = mode;
    try {
      localStorage.setItem(STORAGE_KEYS.VIEW_MODE, mode);
    } catch (e) {}
    applyViewModeUI();
    trackGA4Event("switch_view_mode", { view_mode: mode });
  }

  function applyViewModeUI() {
    const grid = document.getElementById("discoveryGrid");
    if (grid) {
      grid.classList.remove("view-list", "view-compact", "view-large");
      grid.classList.add("view-" + state.viewMode);
    }
    document.querySelectorAll(".view-mode-btn").forEach(function (btn) {
      const active = btn.getAttribute("data-view-mode") === state.viewMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function getTimeMoodConfig() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) {
      return {
        period: "morning",
        icon: "sunrise",
        pill: "Morning • Kiribath, Hoppers & Pol Roti",
        tags: ["Hoppers", "Kandy", "Tea"],
        heroBg: "./assets/images/hero-morning.jpg",
        heroBgFallback: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1600&q=85"
      };
    }
    if (hour >= 11 && hour < 16) {
      return {
        period: "lunch",
        icon: "sun",
        pill: "Lunch • Rice & Curry, Biriyani & Lamprais",
        tags: ["Rice & Curry", "Passara", "Tea"],
        heroBg: "./assets/images/hero-afternoon.jpg",
        heroBgFallback: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1600&q=85"
      };
    }
    if (hour >= 16 && hour < 19) {
      return {
        period: "evening",
        icon: "clock",
        pill: "Evening • Kottu, Hoppers & Ceylon Tea",
        tags: ["Pol Roti", "Ella", "Tea"],
        heroBg: "./assets/images/hero-evening-night.jpg",
        heroBgFallback: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85"
      };
    }
    return {
      period: "evening",
      icon: "moon",
      pill: "Night • Kottu, Biriyani & Short Eats",
      tags: ["Kottu", "Colombo", "Tea"],
      heroBg: "./assets/images/hero-evening-night.jpg",
      heroBgFallback: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85"
    };
  }

  function applyTimeOfDayContext() {
    const mood = getTimeMoodConfig();
    const heroBgImg = document.getElementById("heroBgImage");
    const pill = document.getElementById("timeMoodPill");
    const tagsWrap = document.getElementById("timeMoodTags");

    if (heroBgImg) {
      let fallbackStage = 0;
      heroBgImg.onerror = function () {
        if (fallbackStage === 0 && mood.heroBgFallback) {
          fallbackStage = 1;
          heroBgImg.src = mood.heroBgFallback;
          return;
        }
        heroBgImg.hidden = true;
      };
      heroBgImg.hidden = false;
      heroBgImg.src = mood.heroBg;
    }

    if (pill) {
      pill.innerHTML = lucideIcon(mood.icon, "icon-xs") + "<span>" + escapeHtml(mood.pill) + "</span>";
    }

    if (tagsWrap) {
      tagsWrap.innerHTML = mood.tags.map(function (tag) {
        return "<button type='button' class='mood-tag' data-mood-query='" + escapeHtml(tag) + "'>" + lucideIcon("search", "icon-xs") + "<span>" + escapeHtml(tag) + "</span></button>";
      }).join("");

      tagsWrap.querySelectorAll(".mood-tag").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const q = btn.getAttribute("data-mood-query") || "";
          state.keyword = q;
          dropSuggestionReference();
          state.searchTab = "all";
          const input = document.getElementById("keywordSearch");
          if (input) input.value = q;
          updateClearKeywordBtn();
          closeSearchSuggestions();
          setUnifiedSearchTab("all");
          scrollToSearchSection(false);
        });
      });
    }
    refreshIcons();
  }

  /* =========================================================
     Pure Circular Time-of-Day Food Showcases (Decorative Only)
     No Text Labels, No Click-to-Search, Strictly 1:1 Circles
     ========================================================= */
  function buildShowcaseDishHtml(dish) {
    return (
      "<div class='showcase-dish'>" +
        "<div class='showcase-dish-circle'>" +
          "<span class='dish-orbit-ring'></span>" +
          "<img class='showcase-dish-img' src='" + escapeHtml(dish.image) + "' alt='" + escapeHtml(dish.alt) + "' data-remote-fallback='" + escapeHtml(dish.remoteFallback) + "' data-svg-title='" + escapeHtml(dish.alt) + "' />" +
        "</div>" +
      "</div>"
    );
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function isDesktopViewport() {
    return window.matchMedia(DESKTOP_MQ).matches;
  }

  function getActiveLoop() {
    return isDesktopViewport() ? showcaseLoops.desktop : showcaseLoops.mobile;
  }

  function loopEls(loop) {
    return {
      box: document.getElementById(loop.boxId),
      track: document.getElementById(loop.trackId)
    };
  }

  /* Offset (px) that centres children[idx] inside the box along the loop's axis. */
  function getCenteredOffsetForIndex(loop, box, children, idx) {
    const item = children[idx];
    if (!box || !item) return 0;
    return loop.axis === "y"
      ? box.clientHeight / 2 - (item.offsetTop + item.offsetHeight / 2)
      : box.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2);
  }

  function setTrackOffset(loop, track, offset) {
    track.style.transform = loop.axis === "y"
      ? "translate3d(0, " + offset.toFixed(2) + "px, 0)"
      : "translate3d(" + offset.toFixed(2) + "px, 0, 0)";
  }

  /* Marks the item closest to the box centre as focused. On the desktop loop it also bends
     the column into an arc (items drift right the further they are from the centre). */
  function applyTrackFocus(loop, box, children, offset) {
    const half = (loop.axis === "y" ? box.clientHeight : box.clientWidth) / 2;
    const ARC_RADIUS = 640;
    let closestIdx = 0;
    let minDist = Infinity;

    for (let i = 0; i < children.length; i++) {
      const el = children[i];
      const pos = loop.axis === "y" ? el.offsetTop : el.offsetLeft;
      const size = loop.axis === "y" ? el.offsetHeight : el.offsetWidth;
      const signed = offset + pos + size / 2 - half;
      const dist = Math.abs(signed);

      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }

      if (loop.arc) {
        const d = Math.min(dist, ARC_RADIUS * 0.9);
        // Capped so dishes far from the centre never slide past the edge of the orbit box.
        const sag = Math.min(ARC_RADIUS - Math.sqrt(ARC_RADIUS * ARC_RADIUS - d * d), 100);
        el.style.transform = "translate3d(" + sag.toFixed(1) + "px, 0, 0)";
      }
    }

    for (let i = 0; i < children.length; i++) {
      children[i].classList.toggle("is-focused", i === closestIdx);
    }
  }

  function holdLoopAt(loop, box, track, idx) {
    const children = track.children;
    const offset = getCenteredOffsetForIndex(loop, box, children, idx);
    setTrackOffset(loop, track, offset);
    applyTrackFocus(loop, box, children, offset);
  }

  function updateLoopGeometry() {
    const loop = getActiveLoop();
    const els = loopEls(loop);
    if (!els.box || !els.track || !loop.built || els.track.children.length < 2) return;
    holdLoopAt(loop, els.box, els.track, loop.currentIdx);
  }

  function updateLoopFrame(loop, dt) {
    const els = loopEls(loop);
    const box = els.box;
    const track = els.track;
    if (!box || !track || !loop.built) return;

    const children = track.children;
    const count = loop.itemCount;
    if (children.length === 0 || count === 0) return;

    if (showcaseRuntime.reducedMotion) {
      holdLoopAt(loop, box, track, count);
      return;
    }

    loop.elapsedMs += dt * 1000;

    if (loop.phase === "pause") {
      if (loop.elapsedMs >= loop.pauseMs) {
        loop.elapsedMs -= loop.pauseMs;
        loop.phase = "step";
      } else {
        holdLoopAt(loop, box, track, loop.currentIdx);
        return;
      }
    }

    if (loop.phase === "step") {
      const progress = Math.min(loop.elapsedMs / loop.stepMs, 1);
      const eased = easeInOutCubic(progress);
      const fromOffset = getCenteredOffsetForIndex(loop, box, children, loop.currentIdx);
      const toOffset = getCenteredOffsetForIndex(loop, box, children, loop.currentIdx + 1);
      const currentOffset = fromOffset + (toOffset - fromOffset) * eased;

      setTrackOffset(loop, track, currentOffset);
      applyTrackFocus(loop, box, children, currentOffset);

      if (progress >= 1) {
        loop.currentIdx += 1;
        if (loop.currentIdx >= count * 2) {
          // Jump back one set (visually identical) so the loop never runs out of items.
          loop.currentIdx -= count;
          holdLoopAt(loop, box, track, loop.currentIdx);
        }
        loop.elapsedMs = 0;
        loop.phase = "pause";
      }
    }
  }

  function buildLoopIfNeeded(loop, dishes) {
    if (loop.built) return;
    const track = document.getElementById(loop.trackId);
    if (!track) return;

    // Three copies of the dish list so the loop can wrap seamlessly.
    track.innerHTML = [dishes, dishes, dishes].map(function (group) {
      return group.map(buildShowcaseDishHtml).join("");
    }).join("");
    bindImageFallbacks(track);

    loop.itemCount = dishes.length;
    loop.currentIdx = dishes.length;
    loop.phase = "pause";
    loop.elapsedMs = 0;
    loop.built = true;
  }

  function initHeroShowcase() {
    const hasAnyTrack = document.getElementById("heroMobileTrack") || document.getElementById("heroDesktopTrack");
    if (!hasAnyTrack) return;

    const mood = getTimeMoodConfig();
    const activeDishes = TIME_OF_DAY_SHOWCASE_DISHES[mood.period] || TIME_OF_DAY_SHOWCASE_DISHES.evening;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    showcaseRuntime.reducedMotion = motionQuery.matches;
    onMediaChange(motionQuery, function (e) {
      showcaseRuntime.reducedMotion = e.matches;
    });

    // Build only the loop for the current viewport (the other one stays empty, so its images are never fetched).
    function activateForViewport() {
      buildLoopIfNeeded(getActiveLoop(), activeDishes);
      updateLoopGeometry();
    }
    activateForViewport();

    window.addEventListener("resize", updateLoopGeometry, { passive: true });
    onMediaChange(window.matchMedia(DESKTOP_MQ), activateForViewport);

    // Pause the loop and the CSS hero animations while the hero is scrolled out of view.
    const heroSection = document.querySelector(".hero-section");
    if (heroSection && typeof window.IntersectionObserver === "function") {
      new window.IntersectionObserver(function (entries) {
        const visible = entries[entries.length - 1].isIntersecting;
        showcaseRuntime.heroVisible = visible;
        heroSection.classList.toggle("is-offscreen", !visible);
      }, { threshold: 0 }).observe(heroSection);
    }

    function tick(ts) {
      if (!showcaseRuntime.lastFrameTs) showcaseRuntime.lastFrameTs = ts;
      const dt = Math.min((ts - showcaseRuntime.lastFrameTs) / 1000, 0.05);
      showcaseRuntime.lastFrameTs = ts;

      if (showcaseRuntime.heroVisible) {
        updateLoopFrame(getActiveLoop(), dt);
      }

      showcaseRuntime.rafId = window.requestAnimationFrame(tick);
    }

    showcaseRuntime.rafId = window.requestAnimationFrame(tick);
  }

  /* =========================================================
     Live Autocomplete Suggestions Engine
     ========================================================= */
  let suggestionCatalogCache = null;

  function buildSuggestionCatalog() {
    if (suggestionCatalogCache) return suggestionCatalogCache;
    const catalog = [];
    const seen = new Set();

    function addItem(item) {
      const key = item.type + "::" + item.value.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      catalog.push(item);
    }

    DISH_SUGGESTION_CONCEPTS.forEach(function (cat) {
      addItem({
        type: "dish",
        badge: "Dish",
        icon: cat.icon,
        title: cat.label,
        subtitle: "Explore all " + cat.label + " across Sri Lanka",
        value: cat.id,
        aliases: cat.aliases
      });
    });

    state.shops.filter(function (s) { return s.status === "active"; }).forEach(function (shop) {
      (shop.menu || []).forEach(function (dish) {
        addItem({
          type: "dish",
          badge: "Dish",
          icon: "utensils-crossed",
          title: dish.name,
          subtitle: shop.name + " • " + formatLKR(dish.normalPrice),
          value: dish.name,
          aliases: [dish.category].concat(dish.aliases || [])
        });
      });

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

    suggestionCatalogCache = catalog;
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
        const priorityBoost = item.type === "dish" ? 5 : (item.locKind === "district" ? 2 : 0);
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
      state.keyword = item.value;
      if (input) input.value = item.value;
      updateClearKeywordBtn();
      closeSearchSuggestions();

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

    scrollToSearchSection(false);
  }

  function getActiveLocationShortLabel() {
    if (state.locationMode === "gps") return "GPS";
    if (state.locationMode === "town" && state.selectedTown) return state.selectedTown;
    if (state.locationMode === "district" && state.selectedDistrict) return state.selectedDistrict;
    return "";
  }

  function updateLocationUI() {
    const gpsBtn = document.getElementById("gpsBtn");
    const hasLoc = state.locationMode !== "all";
    const shortLabel = getActiveLocationShortLabel();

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

    ["clearNearRestChip", "clearNearDishChip"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.hidden = !hasLoc;
    });

    refreshIcons();
  }

  /* =========================================================
     "Near" Location Picker: GPS First + Single Combined Combobox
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
    syncFilterChipActiveStates(true);
    updateLocationUI();
    closeNearModal();
    renderDiscovery();
  }

  function clearNearLocation(silent) {
    state.locationMode = "all";
    state.selectedDistrict = "";
    state.selectedTown = "";
    state.referenceCoords = null;
    if (state.activeFilter === "nearest") {
      state.activeFilter = state.keyword.trim() ? "all" : "most_viewed";
    }
    if (state.activeDishFilter === "nearest") {
      state.activeDishFilter = "all";
    }

    const gpsStatus = document.getElementById("gpsStatusText");
    if (gpsStatus) gpsStatus.textContent = "";

    syncFilterChipActiveStates(true);
    updateLocationUI();
    closeNearModal();
    renderDiscovery();
    if (!silent) showToast("Near filter cleared.");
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
        syncFilterChipActiveStates(true);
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
        syncFilterChipActiveStates(true);
        updateLocationUI();
        closeNearModal();
        renderDiscovery();
        showToast("GPS blocked — previewing Nearest from Colombo 03.");
      },
      { enableHighAccuracy: false, timeout: 7000 }
    );
  }

  function centerActiveFilterChip(containerSelector, smooth) {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    const row = document.querySelector(containerSelector);
    if (!row || row.hidden) return;
    const activeChip = row.querySelector(".active");
    if (!activeChip) return;

    const rect = row.getBoundingClientRect();
    const isInViewport = rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight);

    if (smooth && isInViewport) {
      activeChip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      return;
    }

    const targetLeft = Math.max(0, activeChip.offsetLeft - (row.clientWidth - activeChip.offsetWidth) / 2);
    if (typeof row.scrollTo === "function") {
      row.scrollTo({ left: targetLeft, behavior: smooth ? "smooth" : "auto" });
    } else {
      row.scrollLeft = targetLeft;
    }
  }

  function syncFilterChipActiveStates(shouldScroll) {
    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-filter") === state.activeFilter);
    });
    document.querySelectorAll(".dish-filter-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-dish-filter") === state.activeDishFilter);
    });

    if (shouldScroll !== false) {
      centerActiveFilterChip("#restaurantFilterRow", true);
      centerActiveFilterChip("#dishFilterRow", true);
    }
  }

  function setFilter(filterKey) {
    state.activeFilter = filterKey;
    syncFilterChipActiveStates(true);
    renderDiscovery();
  }

  function setDishFilter(filterKey) {
    state.activeDishFilter = filterKey;
    syncFilterChipActiveStates(true);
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
    centerActiveFilterChip(".unified-tab-row", true);
    centerActiveFilterChip("#restaurantFilterRow", true);
    centerActiveFilterChip("#dishFilterRow", true);
  }

  /* A town/district chosen from the search suggestions sets a temporary distance reference.
     Drop it as soon as the keyword changes, unless the person set a real "Near" location. */
  function dropSuggestionReference() {
    if (state.locationMode === "all") state.referenceCoords = null;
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
          return Math.max(best, scoreMatch(keywordQuery, m.name, m.aliases), scoreMatch(keywordQuery, m.category));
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

  function collectDishItems(shopsList, keywordQuery) {
    const items = [];
    shopsList.forEach(function (shop) {
      (shop.menu || []).forEach(function (dish) {
        if (keywordQuery) {
          const matchScore = Math.max(
            scoreMatch(keywordQuery, dish.name, dish.aliases),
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

    let listCueHtml = "<span class='list-highlight-tag is-open'><span>Open</span></span>";
    if (shop.distanceKm !== null) {
      listCueHtml = "<span class='list-highlight-tag is-distance'>" + lucideIcon("map-pin", "icon-xs") + "<span>~" + shop.distanceKm.toFixed(1) + " km</span></span>";
    } else if (shop.googleRating) {
      listCueHtml = "<span class='list-highlight-tag is-rating'>" + lucideIcon("star", "icon-xs icon-star-filled") + "<span>" + shop.googleRating.toFixed(1) + "</span></span>";
    }

    return (
      "<article class='shop-card glass-surface' data-shop-id='" + escapeHtml(shop.id) + "' tabindex='0'>" +
        "<div class='shop-img-wrap'>" +
          "<img class='shop-img' src='" + escapeHtml(shop.image) + "' alt='" + escapeHtml(shop.name) + "' loading='lazy' data-remote-fallback='" + escapeHtml(shop.remoteFallback || "") + "' data-svg-title='" + escapeHtml(shop.name) + "' />" +
          "<div class='card-badges-top'>" + ratingBadge + budgetBadge + "</div>" +
          distanceBadge +
        "</div>" +
        "<div class='shop-body'>" +
          "<h3 class='shop-name'>" + escapeHtml(shop.name) + "</h3>" +
          "<p class='shop-location'>" + lucideIcon("map-pin", "icon-xs") + "<span><span class='loc-town'>" + escapeHtml(shop.town) + "</span><span class='loc-extra'>, " + escapeHtml(shop.district) + " • " + escapeHtml(shop.address) + "</span></span></p>" +
          "<p class='shop-hours'>" + lucideIcon("clock", "icon-xs") + "<span>" + escapeHtml(shop.hours) + "<span class='poya-note'>* Special / Poya day hours follow Terms &amp; Conditions</span></span></p>" +
          "<div class='shop-footer'>" +
            "<span class='view-count-pill'>" + lucideIcon("eye", "icon-xs") + "<span>" + Number(shop.viewCount || 0).toLocaleString() + " views</span></span>" +
            "<a href='" + escapeHtml(shop.mapsUrl) + "' target='_blank' rel='noopener noreferrer' class='maps-chip' data-stop-card='true'>" + lucideIcon("map", "icon-xs") + "<span>Google Maps</span>" + lucideIcon("external-link", "icon-xs") + "</a>" +
          "</div>" +
        "</div>" +
        "<div class='list-right-col'>" +
          listCueHtml +
          "<span class='list-tap-cue' aria-hidden='true'><span>Menu</span>" + lucideIcon("chevron-right", "icon-xs") + "</span>" +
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
    const dishNote = dish.description || dish.category;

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
          "<p class='dish-list-desc'>" + escapeHtml(dishNote) + "</p>" +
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
        "<div class='list-right-col'>" +
          "<span class='list-price-main'>" + formatLKR(dish.normalPrice) + "</span>" +
          "<span class='list-tap-cue is-muted' aria-hidden='true'>" + lucideIcon("chevron-right", "icon-xs") + "</span>" +
        "</div>" +
        /* === COMPARE FEATURE HOOK === */
        (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, dish) : "") +
      "</article>"
    );
  }

  let lastGridHtml = "";

  /* Returns false when the grid already shows exactly this markup (e.g. typing "ko" -> "kot" with the same results). */
  function setGridHtml(grid, html) {
    if (html === lastGridHtml && grid.children.length > 0) return false;
    lastGridHtml = html;
    grid.innerHTML = html;
    return true;
  }

  let scrollRevealObserver = null;

  function getScrollRevealObserver() {
    if (scrollRevealObserver) return scrollRevealObserver;
    if (typeof window.IntersectionObserver !== "function") return null;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

    scrollRevealObserver = new window.IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-revealed");
        observer.unobserve(el);

        const delay = parseFloat(el.style.transitionDelay) || 0;
        setTimeout(function () {
          el.classList.remove("scroll-reveal", "is-revealed");
          el.style.transitionDelay = "";
        }, delay + 560);
      });
    }, {
      threshold: 0.03,
      rootMargin: "0px 0px -16px 0px"
    });

    return scrollRevealObserver;
  }

  function observeScrollReveal(elements, stagger) {
    const observer = getScrollRevealObserver();
    if (!observer || !elements) return;

    Array.prototype.forEach.call(elements, function (el, idx) {
      if (!el || el.classList.contains("scroll-reveal")) return;
      if (stagger) {
        el.style.transitionDelay = Math.min((idx % 6) * 55, 220) + "ms";
      }
      el.classList.add("scroll-reveal");
      observer.observe(el);
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(
      ".below-hero-search-card, .filter-toolbar, .results-header-row, .empty-state"
    );
    observeScrollReveal(targets, false);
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

    observeScrollReveal(
      grid.querySelectorAll(".shop-card, .dish-result-card, .discovery-group-header"),
      true
    );
  }

  function renderDiscovery() {
    const grid = document.getElementById("discoveryGrid");
    const empty = document.getElementById("emptyState");
    const countEl = document.getElementById("resultsCount");
    const summaryEl = document.getElementById("activeLocationSummary");
    const unifiedTabs = document.getElementById("unifiedSearchTabs");
    const restFilterRow = document.getElementById("restaurantFilterRow");
    const dishFilterRow = document.getElementById("dishFilterRow");
    if (!grid || !empty) return;

    const q = state.keyword.trim().toLowerCase();
    const isSearching = q.length > 0;
    const scoped = getScopedShopsWithDistance();
    const scopedShops = scoped.shops;
    const scopeNote = scoped.scopeNote;

    const isDefaultInitialState = !isSearching && state.locationMode === "all" && state.activeFilter === "most_viewed";

    // 1. Unified Smart Search Results (Dishes FIRST, Shops/Restaurants/Locations BELOW)
    if (isSearching) {
      if (unifiedTabs) unifiedTabs.hidden = false;

      const matchingDishes = collectDishItems(scopedShops, q);
      const matchingShops = applyRestaurantFilters(scopedShops, q);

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
        if (matchingDishes.length > 0) {
          html += "<div class='discovery-group-header'><h3>" + lucideIcon("utensils-crossed", "icon-sm") + "<span>Matching Dishes</span></h3><span>" + matchingDishes.length + " dishes</span></div>";
          html += matchingDishes.map(renderDishCardHtml).join("");
          totalShown += matchingDishes.length;
        }
        if (matchingShops.length > 0) {
          html += "<div class='discovery-group-header'><h3>" + lucideIcon("store", "icon-sm") + "<span>Matching Restaurants &amp; Locations</span></h3><span>" + matchingShops.length + " spots</span></div>";
          html += matchingShops.map(renderRestaurantCardHtml).join("");
          totalShown += matchingShops.length;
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
      if (summaryEl) summaryEl.textContent = "Showing matching dishes first, followed by restaurants & towns " + scopeNote;

      if (totalShown === 0) {
        grid.innerHTML = "";
        lastGridHtml = "";
        empty.hidden = false;
        refreshIcons();
        return;
      }

      empty.hidden = true;
      if (setGridHtml(grid, html)) {
        bindImageFallbacks(grid);
        bindGridCardEvents(grid);
        refreshIcons();
      }
      return;
    }

    // 2. Non-search View: Default Initial State shows ONLY the Most-Viewed Restaurant(s)
    if (unifiedTabs) unifiedTabs.hidden = true;
    if (restFilterRow) restFilterRow.hidden = false;
    if (dishFilterRow) dishFilterRow.hidden = true;

    let list = applyRestaurantFilters(scopedShops, "");

    if (isDefaultInitialState) {
      list = list.slice(0, DEFAULT_MOST_VIEWED_LIMIT);
      if (countEl) {
        countEl.textContent = "Top " + list.length + " Most-Viewed Restaurants";
      }
      if (summaryEl) {
        summaryEl.textContent = "Showing the most-viewed spots across Sri Lanka — search above or tap All Spots to see all.";
      }
    } else {
      if (countEl) {
        countEl.textContent = list.length + (list.length === 1 ? " restaurant found" : " restaurants found");
      }
      if (summaryEl) {
        summaryEl.textContent = "Showing restaurants " + scopeNote;
      }
    }

    if (list.length === 0) {
      grid.innerHTML = "";
      lastGridHtml = "";
      empty.hidden = false;
      refreshIcons();
      return;
    }

    empty.hidden = true;
    if (setGridHtml(grid, list.map(renderRestaurantCardHtml).join(""))) {
      bindImageFallbacks(grid);
      bindGridCardEvents(grid);
      refreshIcons();
    }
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
      // Update the counter in place instead of re-rendering the grid behind the open modal.
      Array.prototype.forEach.call(document.querySelectorAll(".shop-card"), function (card) {
        if (card.getAttribute("data-shop-id") !== shopId) return;
        const label = card.querySelector(".view-count-pill > span");
        if (label) label.textContent = Number(shop.viewCount).toLocaleString() + " views";
      });
      lastGridHtml = "";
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
          /* === COMPARE FEATURE HOOK === */
          (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, item, "normal", "compare-menu-btn") : "") +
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
      el.addEventListener("click", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
        openItemBlurModal(el.getAttribute("data-shop-id"), el.getAttribute("data-item-id"), false);
      });
      el.addEventListener("keydown", function (e) {
        if (e.target.closest("[data-stop-card='true']")) return;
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
          "<div class='variant-option-wrap'>" +
            "<button type='button' class='variant-box selected' data-size='normal'>" +
              "<small>Normal Portion</small>" +
              "<strong>" + formatLKR(item.normalPrice) + "</strong>" +
            "</button>" +
            /* === COMPARE FEATURE HOOK === */
            (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, item, "normal", "compare-portion-btn") : "") +
          "</div>" +
          "<div class='variant-option-wrap'>" +
            "<button type='button' class='variant-box' data-size='full'>" +
              "<small>Full Portion</small>" +
              "<strong>" + formatLKR(item.fullPrice) + "</strong>" +
            "</button>" +
            /* === COMPARE FEATURE HOOK === */
            (typeof renderCompareCardButtonHtml === "function" ? renderCompareCardButtonHtml(shop, item, "full", "compare-portion-btn") : "") +
          "</div>" +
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
    state.searchTab = "all";
    state.activeFilter = "most_viewed";
    state.activeDishFilter = "all";

    const kInput = document.getElementById("keywordSearch");
    if (kInput) kInput.value = "";
    updateClearKeywordBtn();
    closeSearchSuggestions();
    clearNearLocation(true);
    setUnifiedSearchTab("all");
  }

  function bindGlobalEvents() {
    const heroFindMealBtn = document.getElementById("heroFindMealBtn");
    if (heroFindMealBtn) {
      heroFindMealBtn.addEventListener("click", function (e) {
        e.preventDefault();
        scrollToSearchSection(true);
        trackGA4Event("hero_find_meal_click", {});
      });
    }

    document.querySelectorAll(".hero-scroll-cue").forEach(function (cue) {
      cue.addEventListener("click", function (e) {
        e.preventDefault();
        scrollToSearchSection(true);
      });
    });

    const kInput = document.getElementById("keywordSearch");
    const kClear = document.getElementById("clearKeywordBtn");
    const searchWrap = document.getElementById("searchAutocompleteWrap");

    if (kInput) {
      kInput.addEventListener("input", function () {
        state.keyword = kInput.value;
        dropSuggestionReference();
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
            scrollToSearchSection(false);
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
        dropSuggestionReference();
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

    document.querySelectorAll(".unified-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        setUnifiedSearchTab(tab.getAttribute("data-search-tab") || "all");
      });
    });

    document.querySelectorAll(".view-mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setViewMode(btn.getAttribute("data-view-mode"));
      });
    });

    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function (e) {
        if (e.target.closest(".near-clear-inline")) return;
        const key = chip.getAttribute("data-filter");
        if (key === "nearest") {
          openNearModal();
          return;
        }
        setFilter(key);
      });
    });

    document.querySelectorAll(".dish-filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function (e) {
        if (e.target.closest(".near-clear-inline")) return;
        const key = chip.getAttribute("data-dish-filter");
        if (key === "nearest") {
          openNearModal();
          return;
        }
        setDishFilter(key);
      });
    });

    ["clearNearRestChip", "clearNearDishChip"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          clearNearLocation(false);
        });
        btn.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            clearNearLocation(false);
          }
        });
      }
    });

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

    const emptyResetBtn = document.getElementById("emptyResetBtn");
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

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

  function initPreloader() {
    if (preloaderStarted) return;
    preloaderStarted = true;

    const preloader = document.getElementById("ct-preloader");
    if (!preloader) {
      document.body.classList.remove("ct-is-loading");
      return;
    }

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsProperty = typeof window.CSS !== "undefined" && typeof window.CSS.registerProperty === "function";

    const INTRO_DURATION_MS = 1450;
    const MAX_INTRO_WAIT_MS = 1800;
    const REVEAL_DURATION_MS = 1350;
    const HARD_FALLBACK_MS = 3200;

    let introDone = false;
    let pageLoaded = document.readyState === "complete";
    let revealStarted = false;
    let finished = false;
    let introTimer = null;
    let maxWaitTimer = null;
    let doneTimer = null;
    let fallbackTimer = null;

    function finishPreloader() {
      if (finished) return;
      finished = true;
      clearTimeout(introTimer);
      clearTimeout(maxWaitTimer);
      clearTimeout(doneTimer);
      clearTimeout(fallbackTimer);
      preloader.classList.add("is-done");
      preloader.setAttribute("aria-hidden", "true");
      document.body.classList.remove("ct-is-loading");
    }

    function startReveal() {
      if (revealStarted || finished) return;
      revealStarted = true;
      clearTimeout(introTimer);
      clearTimeout(maxWaitTimer);

      if (reduceMotion) {
        finishPreloader();
        return;
      }

      if (!supportsProperty) {
        preloader.classList.add("is-fade-exit");
        doneTimer = setTimeout(finishPreloader, 680);
        return;
      }

      preloader.classList.add("is-masking");
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (finished) return;
          preloader.classList.add("is-revealing");
          doneTimer = setTimeout(finishPreloader, REVEAL_DURATION_MS);
        });
      });
    }

    function tryStartReveal() {
      if (revealStarted || finished) return;
      if (introDone && pageLoaded) startReveal();
    }

    if (reduceMotion) {
      fallbackTimer = setTimeout(finishPreloader, 450);
      return;
    }

    void preloader.offsetWidth;
    preloader.classList.add("is-running");

    introTimer = setTimeout(function () {
      introDone = true;
      tryStartReveal();
    }, INTRO_DURATION_MS);

    if (!pageLoaded) {
      window.addEventListener("load", function () {
        pageLoaded = true;
        tryStartReveal();
      }, { once: true });
      maxWaitTimer = setTimeout(startReveal, MAX_INTRO_WAIT_MS);
    }

    fallbackTimer = setTimeout(finishPreloader, HARD_FALLBACK_MS);
  }

  /* === COMPARE FEATURE START === */
  const COMPARE_STORAGE_KEY = "ceylontable_compare_items";
  let compareItems = [];

  function normalizeComparePortion(portion) {
    return portion === "full" ? "full" : "normal";
  }

  function compareKey(shopId, itemId, portion) {
    return String(shopId || "") + "::" + String(itemId || "") + "::" + normalizeComparePortion(portion);
  }

  function loadCompareItems() {
    try {
      const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          compareItems = parsed
            .filter(function (it) { return it && it.shopId && it.itemId; })
            .map(function (it) {
              return Object.assign({}, it, { portion: normalizeComparePortion(it.portion) });
            });
          return;
        }
      }
    } catch (e) {}
    compareItems = [];
  }

  function saveCompareItems() {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareItems));
    } catch (e) {}
  }

  function isDishCompared(shopId, itemId, portion) {
    const key = compareKey(shopId, itemId, portion);
    return compareItems.some(function (it) {
      return compareKey(it.shopId, it.itemId, it.portion) === key;
    });
  }

  function renderCompareCardButtonHtml(shop, dish, portion, extraClass) {
    const p = normalizeComparePortion(portion);
    const pLabel = p === "full" ? "Full" : "Normal";
    const active = isDishCompared(shop.id, dish.id, p);
    const label = active
      ? "Remove " + dish.name + " (" + pLabel + ") from compare"
      : "Add " + dish.name + " (" + pLabel + ") to compare";
    const cls = "compare-toggle-btn" + (extraClass ? " " + extraClass : "") + (active ? " is-compared" : "");
    return (
      "<button type='button' class='" + escapeHtml(cls) + "'" +
        " data-compare-toggle='true' data-stop-card='true'" +
        " data-shop-id='" + escapeHtml(shop.id) + "' data-item-id='" + escapeHtml(dish.id) + "' data-portion='" + p + "'" +
        " aria-pressed='" + String(active) + "' aria-label='" + escapeHtml(label) + "'" +
        " title='" + (active ? "Added to Compare (" + pLabel + ")" : "Add " + pLabel + " to Compare") + "'>" +
        lucideIcon(active ? "check" : "plus", "icon-xs") +
      "</button>"
    );
  }

  function syncCompareFab() {
    const fab = document.getElementById("compareFabBtn");
    const label = document.getElementById("compareFabLabel");
    if (!fab || !label) return;
    const count = compareItems.length;
    label.textContent = "Compare (" + count + ")";
    const compareModal = document.getElementById("compareModal");
    const nearModal = document.getElementById("nearModal");
    const ownerModal = document.getElementById("ownerModal");
    const blockingOpen =
      (compareModal && !compareModal.hidden) ||
      (nearModal && !nearModal.hidden) ||
      (ownerModal && !ownerModal.hidden);
    const visible = count > 0 && !blockingOpen;
    fab.classList.toggle("is-visible", visible);
    fab.setAttribute("aria-hidden", String(!visible));
    fab.setAttribute("tabindex", visible ? "0" : "-1");
  }

  function syncCompareCardButtons() {
    document.querySelectorAll("[data-compare-toggle='true']").forEach(function (btn) {
      const shopId = btn.getAttribute("data-shop-id");
      const itemId = btn.getAttribute("data-item-id");
      const p = normalizeComparePortion(btn.getAttribute("data-portion"));
      const pLabel = p === "full" ? "Full" : "Normal";
      const active = isDishCompared(shopId, itemId, p);
      const wasActive = btn.classList.contains("is-compared");
      if (active !== wasActive) {
        btn.classList.toggle("is-compared", active);
        btn.setAttribute("aria-pressed", String(active));
        btn.setAttribute("title", active ? "Added to Compare (" + pLabel + ")" : "Add " + pLabel + " to Compare");
        btn.innerHTML = lucideIcon(active ? "check" : "plus", "icon-xs");
      }
    });
    lastGridHtml = "";
    refreshIcons();
  }

  function toggleCompareDish(shopId, itemId, portion) {
    const p = normalizeComparePortion(portion);
    const pLabel = p === "full" ? "Full" : "Normal";
    const key = compareKey(shopId, itemId, p);
    const existingIdx = compareItems.findIndex(function (it) {
      return compareKey(it.shopId, it.itemId, it.portion) === key;
    });

    if (existingIdx !== -1) {
      compareItems.splice(existingIdx, 1);
      saveCompareItems();
      syncCompareCardButtons();
      syncCompareFab();
      trackGA4Event("compare_remove_item", { shop_id: shopId, item_id: itemId, portion: p });
      return;
    }

    const shop = state.shops.find(function (s) { return s.id === shopId; });
    const dish = shop && (shop.menu || []).find(function (m) { return m.id === itemId; });
    if (!shop || !dish) return;

    const unitPrice = p === "full" ? dish.fullPrice : dish.normalPrice;
    compareItems.push({
      shopId: shop.id,
      itemId: dish.id,
      portion: p,
      portionLabel: pLabel,
      dishName: dish.name,
      price: unitPrice,
      shopName: shop.name,
      town: shop.town,
      image: dish.image,
      remoteFallback: dish.remoteFallback || ""
    });

    saveCompareItems();
    syncCompareCardButtons();
    syncCompareFab();
    trackGA4Event("compare_add_item", { shop_id: shop.id, item_name: dish.name, portion: p });
  }

  function clearCompareList() {
    compareItems = [];
    saveCompareItems();
    syncCompareCardButtons();
    syncCompareFab();
    closeCompareModal();
    showToast("Compare list cleared.");
    trackGA4Event("compare_clear_all", {});
  }

  function closeCompareModal() {
    const modal = document.getElementById("compareModal");
    if (modal) modal.hidden = true;
    syncCompareFab();
  }

  function renderCompareModal() {
    const body = document.getElementById("compareModalBody");
    if (!body) return;

    if (compareItems.length === 0) {
      closeCompareModal();
      return;
    }

    const rowsHtml = compareItems.map(function (entry) {
      const p = normalizeComparePortion(entry.portion);
      const pLabel = entry.portionLabel || (p === "full" ? "Full" : "Normal");
      const shop = state.shops.find(function (s) { return s.id === entry.shopId; });
      const dish = shop && (shop.menu || []).find(function (m) { return m.id === entry.itemId; });
      const dishName = dish ? dish.name : entry.dishName;
      const itemPrice = dish ? (p === "full" ? dish.fullPrice : dish.normalPrice) : (entry.price || entry.normalPrice);
      const shopName = shop ? shop.name : entry.shopName;
      const town = shop ? shop.town : entry.town;
      const image = dish ? dish.image : entry.image;
      const remoteFallback = dish ? (dish.remoteFallback || "") : (entry.remoteFallback || "");

      return (
        "<div class='compare-item-row'>" +
          "<img class='compare-item-thumb' src='" + escapeHtml(image) + "' alt='" + escapeHtml(dishName) + "' data-remote-fallback='" + escapeHtml(remoteFallback) + "' data-svg-title='" + escapeHtml(dishName) + "' />" +
          "<div class='compare-item-info'>" +
            "<div class='compare-item-title-row'>" +
              "<h3 class='compare-item-name'>" + escapeHtml(dishName) + "</h3>" +
              "<span class='compare-portion-pill'>" + escapeHtml(pLabel) + "</span>" +
            "</div>" +
            "<p class='compare-item-meta'>" + lucideIcon("store", "icon-xs") + "<span>" + escapeHtml(shopName) + "</span></p>" +
            "<p class='compare-item-meta'>" + lucideIcon("map-pin", "icon-xs") + "<span>" + escapeHtml(town) + "</span></p>" +
          "</div>" +
          "<div class='compare-item-actions'>" +
            "<span class='compare-item-price'>" + formatLKR(itemPrice) + "</span>" +
            "<button type='button' class='compare-remove-btn' data-compare-remove='true' data-shop-id='" + escapeHtml(entry.shopId) + "' data-item-id='" + escapeHtml(entry.itemId) + "' data-portion='" + p + "'>" +
              lucideIcon("x", "icon-xs") + "<span>Remove</span>" +
            "</button>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    body.innerHTML =
      "<div class='compare-modal-header'>" +
        "<div>" +
          "<h2 id='compareModalTitle'>Compare Dishes (" + compareItems.length + ")</h2>" +
          "<p>Compare individual dish &amp; portion prices across restaurants &amp; towns.</p>" +
        "</div>" +
        "<button type='button' id='compareClearAllBtn' class='btn btn-outline btn-sm'>" +
          lucideIcon("trash-2", "icon-xs") + "<span>Clear All</span>" +
        "</button>" +
      "</div>" +
      "<div class='compare-items-list'>" + rowsHtml + "</div>";

    bindImageFallbacks(body);

    const clearAllBtn = document.getElementById("compareClearAllBtn");
    if (clearAllBtn) clearAllBtn.addEventListener("click", clearCompareList);

    body.querySelectorAll("[data-compare-remove='true']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleCompareDish(
          btn.getAttribute("data-shop-id"),
          btn.getAttribute("data-item-id"),
          btn.getAttribute("data-portion")
        );
        renderCompareModal();
      });
    });

    refreshIcons();
  }

  function openCompareModal() {
    const modal = document.getElementById("compareModal");
    if (!modal || compareItems.length === 0) return;
    renderCompareModal();
    modal.hidden = false;
    syncCompareFab();
    trackGA4Event("compare_open_modal", { item_count: compareItems.length });
  }

  function initCompareFeature() {
    loadCompareItems();
    syncCompareFab();

    const fab = document.getElementById("compareFabBtn");
    const closeBtn = document.getElementById("closeCompareModal");
    const modal = document.getElementById("compareModal");

    if (fab) fab.addEventListener("click", openCompareModal);
    if (closeBtn) closeBtn.addEventListener("click", closeCompareModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeCompareModal();
      });
    }

    if (typeof window.MutationObserver === "function") {
      const fabObserver = new window.MutationObserver(syncCompareFab);
      ["compareModal", "nearModal", "ownerModal"].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) fabObserver.observe(el, { attributes: true, attributeFilter: ["hidden"] });
      });
    }

    document.addEventListener("click", function (e) {
      const toggleBtn = e.target.closest("[data-compare-toggle='true']");
      if (!toggleBtn) return;
      e.preventDefault();
      e.stopPropagation();
      toggleCompareDish(
        toggleBtn.getAttribute("data-shop-id"),
        toggleBtn.getAttribute("data-item-id"),
        toggleBtn.getAttribute("data-portion") || "normal"
      );
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal && !modal.hidden) {
        e.stopImmediatePropagation();
        closeCompareModal();
      }
    }, true);
  }
  /* === COMPARE FEATURE END === */

  /* === CEYLONTABLE FOOTER START === */
  function initCeylonFooter() {
    document.querySelectorAll("[data-ct-footer-nav]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        const action = el.getAttribute("data-ct-footer-nav");
        const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (action === "home") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        } else if (action === "search") {
          e.preventDefault();
          scrollToSearchSection(true);
        } else if (action === "restaurants") {
          e.preventDefault();
          const target = document.getElementById("discoverySection");
          if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        } else if (action === "compare") {
          e.preventDefault();
          if (typeof openCompareModal === "function" && Array.isArray(compareItems) && compareItems.length > 0) {
            openCompareModal();
          } else {
            showToast("Your compare shortlist is empty — tap + on any dish to add it.");
          }
        }
      });
    });

    const revealItems = document.querySelectorAll(".ct-footer-reveal");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (revealItems.length > 0 && !reduceMotion && typeof window.IntersectionObserver === "function") {
      revealItems.forEach(function (el) { el.classList.add("is-pending"); });
      const footerObserver = new window.IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.remove("is-pending");
          el.classList.add("is-visible");
          observer.unobserve(el);
          setTimeout(function () {
            el.style.willChange = "auto";
          }, 600);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
      revealItems.forEach(function (el) { footerObserver.observe(el); });
    } else {
      revealItems.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }
  /* === CEYLONTABLE FOOTER END === */

  function init() {
    initPreloader();
    state.shops = SAMPLE_RESTAURANTS.map(function (s) { return Object.assign({}, s); });
    loadSessionViews();
    initTheme();
    initViewMode();
    initHeaderScrollAndDrawer();
    initModalScrollLock();
    bindImageFallbacks(document);
    applyTimeOfDayContext();
    initHeroShowcase();
    syncFilterChipActiveStates(false);
    updateLocationUI();
    bindGlobalEvents();
    /* === COMPARE FEATURE HOOK === */
    if (typeof initCompareFeature === "function") initCompareFeature();
    /* === CEYLONTABLE FOOTER HOOK === */
    if (typeof initCeylonFooter === "function") initCeylonFooter();
    renderDiscovery();
    window.requestAnimationFrame(function () {
      centerActiveFilterChip("#restaurantFilterRow", false);
    });
    initScrollReveal();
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