import { PrepopulatedSample, SimulatorTweet } from "./types";

export const PREPOPULATED_SAMPLES: PrepopulatedSample[] = [
  {
    id: "toponym",
    title: "Toponym Ambiguity (Washington State vs DC)",
    tweetText: "Heading to Washington for the summer summit! Can't wait to hike around the gorgeous mountains tomorrow.",
    profileLocation: "Seattle Area",
    timezone: "Pacific Time (US & Canada)",
    website: "https://www.naturetrails.org",
    friends: "Mainly users in Seattle, Vancouver, and Portland",
    description: "Demonstrates NLP 'Toponym Resolution' resolving 'Washington' as Washington State instead of Washington D.C., using context words ('mountains', 'hike') and Seattle friends."
  },
  {
    id: "dialect",
    title: "Local Dialect & Slang (Machine Learning)",
    tweetText: "This deep dish pizza is hella good! Hanging out with some epic folks near the harbor tonight.",
    profileLocation: "San Francisco, CA",
    timezone: "Central Time (US & Canada)",
    website: "https://pizzalover.blog",
    friends: "Chicago local guides & California food bloggers",
    description: "Highlights the Machine Learning probabilistic challenge: 'hella' is northern California slang, but 'deep dish pizza' is symbolic of Chicago. The system resolves this conflict using the profile location and Central Time zone details."
  },
  {
    id: "cyberbullying",
    title: "Cyberbullying / Anonymity Tracker",
    tweetText: "I know exactly where you are. I am literally standing right outside the Queen's Elms student village in 10 minutes.",
    profileLocation: "Bieber Town (Fake)",
    timezone: "London / GMT",
    website: "N/A",
    friends: "Almost all friends list is based around Belfast, Northern Ireland",
    description: "Exposes a cyberbully using a fake/fictitious profile location ('Bieber Town'). Location inference parses 'Queen's Elms' (Belfast college housing) and matches London timezone & local Belfast friends network to establish physical location."
  },
  {
    id: "disaster",
    title: "Crisis Sensor (TEDAS Earthquake Alert)",
    tweetText: "Mọi người ở Hà Nội có bị lắc không vậy? Động Đất sập tủ rồi!!! Sợ quá!!!",
    profileLocation: "N/A",
    timezone: "Hanoi (GMT+7)",
    website: "N/A",
    friends: "Users in Hanoi, Dong Da, Hoan Kiem district",
    description: "Simulates a local crisis sensor. The tweet is written in Vietnamese with local dialect ('lắc', 'động đất'). NLP extracts 'Hà Nội' and geocodes it to coordinate centroids for emergency services."
  }
];

export const CRISIS_SIMULATION_TWEETS: SimulatorTweet[] = [
  {
    id: "c1",
    user: "an_nguyen",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=60",
    text: "Mặt đất rung lắc mạnh quá! Ở khu vực Hoàn Kiếm rung rinh cả bàn làm việc luôn rồi các bác ơi!",
    profileLoc: "Hanoi, Vietnam",
    timezone: "Hanoi (GMT+7)",
    website: "N/A",
    friendsLoc: "Hanoi",
    actualLocation: { lat: 21.0285, lng: 105.8542, name: "Hoàn Kiếm, Hà Nội" },
    inferredLocation: { lat: 21.0285, lng: 105.8542, name: "Hoàn Kiếm, Hà Nội", confidence: 0.95 },
    timestamp: "10 giây trước"
  },
  {
    id: "c2",
    user: "trung_nguyen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=60",
    text: "Sợ thế, chung cư ở Hà Đông lắc lư chao đảo hẳn 5-10 giây! Có ai bị giống em không?",
    profileLoc: "Hà Đông",
    timezone: "Hanoi (GMT+7)",
    website: "N/A",
    friendsLoc: "Hanoi",
    actualLocation: { lat: 20.9678, lng: 105.7762, name: "Hà Đông, Hà Nội" },
    inferredLocation: { lat: 20.9704, lng: 105.7745, name: "Hà Đông, Hà Nội", confidence: 0.92 },
    timestamp: "1 phút trước"
  },
  {
    id: "c3",
    user: "minh_quan_95",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=60",
    text: "Vừa cảm nhận chấn động cực kì rõ luôn. Toà nhà văn phòng ở Duy Tân, Cầu Giấy rung rinh cả kính.",
    profileLoc: "Cầu Giấy, Hà Nội",
    timezone: "Hanoi (GMT+7)",
    website: "https://quanit.dev",
    friendsLoc: "Hanoi",
    actualLocation: { lat: 21.0273, lng: 105.7862, name: "Cầu Giấy, Hà Nội" },
    inferredLocation: { lat: 21.0290, lng: 105.7891, name: "Cầu Giấy, Hà Nội", confidence: 0.89 },
    timestamp: "2 phút trước"
  },
  {
    id: "c4",
    user: "linh_chi_bui",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=60",
    text: "Hà Nội vừa động đất à? Nhà ở Hai Bà Trưng rung hết cốc chén thủy tinh rồi này @@",
    profileLoc: "Hai Bà Trưng, HN",
    timezone: "Hanoi (GMT+7)",
    website: "N/A",
    friendsLoc: "Hanoi, Haiphong",
    actualLocation: { lat: 21.0123, lng: 105.8504, name: "Hai Bà Trưng, Hà Nội" },
    inferredLocation: { lat: 21.0118, lng: 105.8492, name: "Hai Bà Trưng, Hà Nội", confidence: 0.93 },
    timestamp: "3 phút trước"
  },
  {
    id: "c5",
    user: "hanoi_times",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop&q=60",
    text: "Tin Nhanh: Người dân Thủ đô ghi nhận nhiều dư chấn rung lắc kéo dài. Chúng tôi đang kiểm tra tâm chấn.",
    profileLoc: "Hanoi, Vietnam",
    timezone: "Hanoi (GMT+7)",
    website: "https://hanoitimes.vn",
    friendsLoc: "Vietnam",
    actualLocation: { lat: 21.0278, lng: 105.8342, name: "Đống Đa, Hà Nội" },
    inferredLocation: { lat: 21.0278, lng: 105.8342, name: "Đống Đa, Hà Nội", confidence: 0.85 },
    timestamp: "4 phút trước"
  }
];

export const METHOD_ACCURACIES = [
  { method: "Probabilistic (ML)", year: 2010, accuracy: 51.0, coverage: "160km", type: "User location" },
  { method: "Geographic Topic Model (NLP)", year: 2010, accuracy: 24.0, coverage: "State level", type: "Home location" },
  { method: "Language Models (Dynamic)", year: 2011, accuracy: 13.9, coverage: "Zip code level", type: "Tweet location" },
  { method: "Language Models (Hybrid)", year: 2011, accuracy: 29.8, coverage: "Town level", type: "Tweet location" },
  { method: "Gaussian Mixture & ML Estimator", year: 2012, accuracy: 49.9, coverage: "160km", type: "Home location" },
  { method: "Probabilistic (ML on Friends)", year: 2012, accuracy: 62.3, coverage: "160km", type: "Home location" },
  { method: "Machine Learning (Heuristic)", year: 2012, accuracy: 20.0, coverage: "10km", type: "Tweet location" },
  { method: "Dynamic Bayesian Networks", year: 2012, accuracy: 57.0, coverage: "0.1km", type: "Home location" },
  { method: "Gazetteer (Toponym Matching)", year: 2013, accuracy: 37.0, coverage: "10km", type: "Tweet location" },
  { method: "Probabilistic Refined Algorithm", year: 2014, accuracy: 60.0, coverage: "10km", type: "Users main location" }
];
