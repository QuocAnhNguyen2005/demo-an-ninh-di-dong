export interface LocationEntity {
  text: string;
  type: string;
  resolvedTo: string;
  coordinates: { lat: number; lng: number };
  reasoning: string;
}

export interface InferredLocation {
  locationName: string;
  coordinates: { lat: number; lng: number };
  confidence: number;
  detectedFrom: string;
  reasoning: string;
}

export interface SpatialIndicator {
  indicatorType: string;
  value: string;
  derivedLocation: string;
  reliability: "High" | "Medium" | "Low";
}

export interface MethodDetail {
  nlp: {
    fScore: number;
    detail: string;
  };
  gazetteer: {
    matchFound: boolean;
    matchedDb: string;
    detail: string;
  };
  machineLearning: {
    probabilityDistribution: string;
    detail: string;
  };
}

export interface LocationInferenceResponse {
  entities: LocationEntity[];
  inferredHome: InferredLocation;
  inferredTweetLocation: InferredLocation;
  spatialIndicatorsFound: SpatialIndicator[];
  methodAnalysis: MethodDetail;
}

export interface PrepopulatedSample {
  id: string;
  title: string;
  tweetText: string;
  profileLocation: string;
  timezone: string;
  website: string;
  friends: string;
  description: string;
}

// Scenario types
export interface SimulatorTweet {
  id: string;
  user: string;
  avatar: string;
  text: string;
  profileLoc?: string;
  timezone?: string;
  website?: string;
  friendsLoc?: string;
  actualLocation?: { lat: number; lng: number; name: string };
  inferredLocation?: { lat: number; lng: number; name: string; confidence: number };
  timestamp: string;
}
