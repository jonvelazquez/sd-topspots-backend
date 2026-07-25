import { NextResponse } from "next/server";

export async function GET() {
  const spots = [
    {
      id: 1,
      name: "Go For A Run In The San Diego Zoo Safari Park",
      description: "A half marathon on a trail running through the Safari Park, where animals roam free? Sounds like a barrel of monkeys (or rhinos).",
      location: [33.09745, -116.99572],
      imageUrl: "/images/safari-park.png"
    },
    {
      id: 2,
      name: "Play Tourist For The Afternoon With A Stroll Around Seaport Village",
      description: "It may be a touristy spot with lots of tourist trap shops selling hats and sunglasses, but it’s definitely worth the walk to get great views of the harbor and Coronado, or just to enjoy the breeze.",
      location: [32.70922, -117.17007],
      imageUrl: "/images/seaport-village.png"
    },
    {
      id: 3,
      name: "Get Your Ultimate Geek On At Comic Con In July",
      description: "Holy geekfest Batman. Every year, downtown San Diego turns into the biggest PR campaign Hollywood can buy...",
      location: [32.70648, -117.16614],
      imageUrl: "/images/comic-con.png"
    },
    {
      id: 4,
      name: "Take A Beer Tour At Stone Brewery",
      description: "This special behind the scenes tour, lead by an “indoctrination specialist,” takes you behind the curtain of Stone’s diabolically tasty brews...",
      location: [33.115875, -117.120022],
      imageUrl: "/images/stone-brewery.png"
    },
    {
      id: 5,
      name: "Grub Like The Localvores Do With Dinner At Café 21",
      description: "With two locations (Downtown and North Park) Café 21 serves some delicious locally sourced, ethically raised hippie food...",
      location: [32.715382, -117.160545],
      imageUrl: "/images/cafe-21.png"
    },
    {
      id: 6,
      name: "Take A Surf Lesson At Surfari",
      description: "Hey there shark bait, want to hit the waves but not sure how? Check out Surfari Surf for lessons, camps, or just a board rental.",
      location: [32.783761, -117.252811],
      imageUrl: "/images/surfari-surf-lesson.png"
    },
    {
      id: 7,
      name: "Take In The Epic Views At Torrey Pines",
      description: "Get up early on a Saturday and head out to La Jolla for some hiking at Torrey Pines State Reserve...",
      location: [32.926988, -117.259269],
      imageUrl: "/images/torrey-pines.png"
    },
    {
      id: 8,
      name: "Get Chills And Thrills With A Ghost Tour Through The Gaslamp",
      description: "The historic part of San Diego has a colorful Wild West past...",
      location: [32.712614, -117.160163],
      imageUrl: "/images/gaslamp-ghost-tour.png"
    },
    {
      id: 9,
      name: "Find Nemo At The Birch Aquarium",
      description: "Take in the beauty of California’s coral reefs and kelp forests...",
      location: [32.865938, -117.250414],
      imageUrl: "/images/birch-aquarium.png"
    },
    {
      id: 10,
      name: "Visit The Mummies At The Museum Of Man",
      description: "This anthropology museum may be small but it packs in fascinating exhibits...",
      location: [32.731771, -117.152293],
      imageUrl: "/images/museum-of-man.png"
    },
    {
      id: 11,
      name: "Pet The Cats At The Adams Avenue Book Store",
      description: "This used book store has a wide selection to choose from and two presumably well-read felines...",
      location: [32.763499, -117.11713],
      imageUrl: "/images/adams-bookstore.png"
    },
    {
      id: 12,
      name: "Order The Kangaroo At Crazee Burger",
      description: "Where else in California are you going to get to eat a burger made of exotic meat like alligator, ostrich, and antelope?",
      location: [32.750202, -117.129937],
      imageUrl: "/images/crazee-burger.png"
    },
    {
      id: 13,
      name: "Head To Convoy Street For Your Asian Food Fix",
      description: "San Diego has quite a large and diverse Asian population...",
      location: [32.824932, -117.155888],
      imageUrl: "/images/convoy-district.png"
    },
    {
      id: 14,
      name: "Go For A Dip In The Natural Hot Springs At Agua Caliente",
      description: "For just five bucks you could be lounging in warm water goodness provided by the nearby hot springs...",
      location: [32.951521, -116.305594],
      imageUrl: "/images/agua-caliente-hot-springs.png"
    },
    {
      id: 15,
      name: "Dig For Treasure At Thrift Trader…",
      description: "This local thrift store specializes in records, shoes and clothes...",
      location: [32.799316, -117.244245],
      imageUrl: "/images/thrift-trader.png"
    },
    {
      id: 16,
      name: "…Or Go For Luxury Goods At Fashion Valley",
      description: "Fashion Valley showcases plenty of upscale brands like Hermes, Gucci, and Armani...",
      location: [32.767874, -117.166531],
      imageUrl: "/images/fashion-valley.png"
    },
    {
      id: 17,
      name: "Spend A Wednesday Afternoon At The OB Farmers Market",
      description: "Live music, open-air food venders, llama rides…what’s not to love?",
      location: [32.746271, -117.250631],
      imageUrl: "/images/farmers-market.png"
    },
    {
      id: 18,
      name: "Take A Dive With House Of Scuba",
      description: "House of Scuba offers diving classes for everyone from beginner to professional levels...",
      location: [32.81928, -117.225294],
      imageUrl: "/images/scuba.png"
    },
    {
      id: 19,
      name: "Rock The Casbah",
      description: "This divey venue has been around since 1989 and has brought in bands like Nirvana, Joan Jett...",
      location: [32.730278, -117.17185],
      imageUrl: "/images/casbah-concert.png"
    },
    {
      id: 20,
      name: "Got Kids? Get Thee To Legoland",
      description: "This amusement park is best for kids 12 and under...",
      location: [33.128048, -117.311518],
      imageUrl: "/images/legoland.png"
    },
    {
      id: 21,
      name: "Peruse Some Page Turners At The New Central Library",
      description: "The massive building downtown just opened last fall...",
      location: [32.709029, -117.154239],
      imageUrl: "/images/central-library.png"
    },
    {
      id: 22,
      name: "Check Out “How The Grinch Stole Christmas” At The Old Globe",
      description: "Every year, the Old Globe Theater puts on “How the Grinch Stole Christmas: The Musical.”",
      location: [32.73228, -117.151504],
      imageUrl: "/images/old-globe-theatre.png"
    },
    {
      id: 23,
      name: "Catch A Concert At The Spreckels Organ Pavilion",
      description: "Every Sunday, an organist performs a free concert on the 4,530 pipes.",
      location: [32.72941, -117.150415],
      imageUrl: "/images/organ-pavilion.png"
    },
    {
      id: 24,
      name: "Rent A Bike At Ray’s And Cruise The Boardwalk",
      description: "Ten bucks will get you an all-day rental on a beach cruiser at Ray’s Rentals...",
      location: [32.782899, -117.252743],
      imageUrl: "/images/mission-beach-boardwalk.png"
    },
    {
      id: 25,
      name: "Catch A Double Feature At The South Bay Drive-In",
      description: "It’s a two-for-one deal at the South Bay Drive-In...",
      location: [32.578109, -117.086512],
      imageUrl: "/images/drive-in-theatre.png"
    },
    {
      id: 26,
      name: "Join In The Ninja Night Race",
      description: "This relatively new cycling race takes place at night...",
      location: [32.731115, -117.13824],
      imageUrl: "/images/ninja-night-race.png"
    },
    {
      id: 27,
      name: "Get A Bird’s Eye View Of Black’s Beach",
      description: "See the world from above with tandem or solo hang gliding from Torrey Pines Gliderport...",
      location: [32.887686, -117.252963],
      imageUrl: "/images/blacks-beach.png"
    },
    {
      id: 28,
      name: "Check Out The Growing Art Scene In Barrio Logan",
      description: "Barrio Logan has grown into an enclave for artists with several new galleries...",
      location: [32.692975, -117.136492],
      imageUrl: "/images/barrio-logan.png"
    },
    {
      id: 29,
      name: "Treat Yourself To Extraordinary Desserts—Yum!",
      description: "This dessert bar and restaurant in Banker’s Hill is a must for anyone with a major sweet tooth.",
      location: [32.720263, -117.16597],
      imageUrl: "/images/extraordinary-desserts.png"
    },
    {
      id: 30,
      name: "Brunch It At Hash House A Go Go",
      description: "This popular eatery is packed on weekend mornings so get in early for their amazing brunch.",
      location: [32.743886, -117.160621],
      imageUrl: "/images/hash-house-a-go-go.png"
    }
  ];

  return NextResponse.json({ data: spots });
}
