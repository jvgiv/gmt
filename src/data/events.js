const events = [
  // {
  //   name: "43rd Annual Dogwood Crosstown Classic, Presented by Batista Grading Inc",
  //   link: "https://www.discgolfscene.com/tournament/43rd_Annual_Dogwood_Crosstown_Classic_Presented_by_Batista_Grading_Inc_2026",
  //   desc: "The 43rd Annual Dogwood Crosstown Classic, Presented by Batista Grading Inc is right around the corner and will be part of the NC Point Series. $3,000 added cash.",
  //   date: "April 3-5, 2026",
  //   imageLink:
  //     "https://m.discgolfscene.com/flyers/tournaments/46484/39th-annual-dogwood-crosstown-classic-presented-by-eastern-disc-golf-1643254692-large.jpg",
  // },
  // {
  //   name: "Sunshine Open at 501 and Mile Marker 63 - Presented by Abreu Karol, and GMT",
  //   link: "https://www.discgolfscene.com/tournament/Sunshine_Open_at_501_and_Mile_Marker_63_Pros_Presented_by_Abreu_Karol_and_GMT_2026",
  //   desc: "Abreu Karol, Greatest Media Team, First Available Print and Apparel, and Disc Golf 978 are teaming up once more to bring you the newly rebranded Sunshine Open. Pros and amateurs will play three rounds with tee times all three days.",
  //   date: "May 29-31, 2026",
  //   imageLink:
  //     "https://m.discgolfscene.com/flyers/tournaments/107126/discmania-presents-sunshine-open-at-501-and-mile-marker-63-presented-by-abreu-karol-and-gmt-1776988907-large.jpg",
  // },
  // {
  //   name: "DGVTour #6 - Brewster Ridge Open Driven by Innova - DGPT Q-Series",
  //   link: "https://www.discgolfscene.com/tournament/DGVTour_6_Brewster_Ridge_Open_2026",
  //   desc: "Filming MPO Round 1, FPO Highlights, and MPO Round 3.",
  //   date: "June 19-21, 2026",
  //   location: "Vermont",
  //   imageLink:
  //     "https://m.discgolfscene.com/logos/clubs/5623/disc-golf-vermont-e30ca6233f0d.jpg",
  // },
  // {
  //   name: "East Coast Metal Roofing presents The Massachusetts State Championship powered by Discmania",
  //   link: "https://www.discgolfscene.com/tournament/East_Coast_Metal_Roofing_presents_The_Massachusetts_State_Championship_2026",
  //   desc: "Filming MPO Rounds 1-3.",
  //   date: "June 26-28, 2026",
  //   location: "Massachusetts",
  //   imageLink:
  //     "https://m.discgolfscene.com/flyers/tournaments/107906/east-coast-metal-roofing-presents-the-massachusetts-state-championship-powered-by-discmania-1773240074-large.jpg",
  // },
  // {
  //   name: "2026 Daceyland Open",
  //   link: "https://www.discgolfscene.com/tournament/2026_Daceyland_Open_2026",
  //   desc: "Filming the Skins Match + MPO and FPO Final Rounds.",
  //   date: "July 24-26, 2026",
  //   location: "Massachusetts",
  //   imageLink:
  //     "https://m.discgolfscene.com/logos/tournaments/109344/2026_Daceyland_Open_20261771355384.jpg",
  // },
  // {
  //   name: "2026 North Cove Classic - Powered by Greatest Media Team",
  //   link: "https://www.discgolfscene.com/tournament/2026_North_Cove_Classic_Powered_by_GMT",
  //   desc: "Hosting a flex start on the 7th.",
  //   date: "August 8-9, 2026",
  //   location: "Marion, NC",
  //   imageLink:
  //     "https://m.discgolfscene.com/flyers/tournaments/114593/2026-north-cove-classic-powered-by-greatest-media-team-1783374413-large.jpg",
  // },
  // {
  //   name: "Huk Be a Lady",
  //   link: "",
  //   desc: "Filming FPO Round 1 Highlights as well as FPO Round 2",
  //   date: "August 15, 2026",
  //   location: "North Carolina",
  //   imageLink:
  //     "",
  // },
  // {
  //   name: "Phoenix & Griffin Games presents the 2026 Syracuse Open sponsored by The Pizza Cutters",
  //   link: "https://www.discgolfscene.com/tournament/The_Syracuse_Open_2026",
  //   desc: "Filming all three rounds of MPO.",
  //   date: "September 12-13, 2026",
  //   location: "New York",
  //   imageLink:
  //     "https://m.discgolfscene.com/logos/tournaments/111542/The_Syracuse_Open_20261786022625.jpg",
  // },
  // {
  //   name: "Nantucket Open",
  //   link: "https://www.discgolfscene.com/tournament/2026_Nantucket_Disc_Golf_Open_Pro_Day_Presented_by_GMT_and_Nantucket_Disc_Golf_Club",
  //   desc: "Filming FPO Round 1 and MPO Round 2.",
  //   date: "October 3, 2026",
  //   location: "Massachusetts",
  //   imageLink:
  //     "https://m.discgolfscene.com/logos/clubs/2426/nantucket-disc-golf-d5c828e5551e.jpg",
  // },
  // {
  //   name: "Massachusetts Grand Prix Presented by Abreu Karol",
  //   link: "https://www.discgolfscene.com/tournament/2026_Massachusetts_Grand_Prix_Presented_by_Abreu_Karol",
  //   desc: "Filming MPO Round 2.",
  //   date: "October 18-19, 2026",
  //   location: "Massachusetts",
  //   imageLink:
  //     "/sched.png",
  // },
  // {
  //   name: "35th Annual Augusta Classic Sponsored by Kastaplast",
  //   link: "https://www.discgolfscene.com/tournament/2026_Augusta_Classic",
  //   desc: "Filming MPO Rounds 1-3.",
  //   date: "October 23 - 25",
  //   location: "Georgia + South Carolina",
  //   imageLink:
  //     "https://m.discgolfscene.com/logos/tournaments/109624/2026_Augusta_Classic1771866540.jpg",
  // },
  // {
  //   name: "Hub City Halloween Open",
  //   link: "https://www.discgolfscene.com/tournament/The_Hub_City_Halloween_Open_presented_by_Great_Courses_of_South_Carolina_2026",
  //   desc: "Filming Mixed Dubs Skins + MPO Rounds 1-3.",
  //   date: "October 30 - November 1, 2026",
  //   location: "South Carolina",
  //   imageLink:
  //     "https://m.discgolfscene.com/logos/tournaments/43998/Hub_City_Halloween_Open_20221658251829.jpg",
  // },
  {
    name: "2027 Charlotte Roar - Presented by MVP Disc Sports and GMT, Powered by Infinite Discs",
    link: "https://www.discgolfscene.com/tournament/2026_Charlotte_Roar_Presented_by_MVP_Discs_and_GMT_Powered_by_Infinite_Discs_2027",
    desc: "Filming Putting + Distance Contest, MPO Rounds 1-3, FPO Final Round.",
    date: "January 2-3, 2027",
    location: "North Carolina",
    imageLink:
      "/cltr.png"
  }
];

export default events;