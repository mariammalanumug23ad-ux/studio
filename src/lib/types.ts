export type Plant = {
  id: string;
  name: string;
  species: string;
  purchaseDate: string;
  imageId: string;
  careSchedule: {
    watering: number; // days between watering
    fertilizing: number; // days between fertilizing
  };
  growthLog: {
    date: string;
    imageId: string;
    notes: string;
  }[];
};

export type ForumPost = {
  id: string;
  title: string;
  author: string;
  authorAvatarId: string;
  date: string;
  content: string;
  plantImageId?: string;
  replies: {
    id: string;
    author: string;
    authorAvatarId: string;
    date: string;
    content: string;
  }[];
};

export type CareTask = {
  id: string;
  plantId: string;
  plantName: string;
  plantImageId: string;
  type: 'watering' | 'fertilizing';
  dueDate: string;
};

export type EncyclopediaEntry = {
  id:string;
  species: string;
  commonName: string;
  imageId: string;
  description: string;
  careInstructions: {
    light: string;
    water: string;
    soil: string;
    fertilizer: string;
  };
};
