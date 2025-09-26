import type { Plant, ForumPost, CareTask, EncyclopediaEntry } from '@/lib/types';
import { add, format } from 'date-fns';

const today = new Date();

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Monty',
    species: 'Monstera Deliciosa',
    purchaseDate: '2023-01-15',
    imageId: 'monstera-1',
    careSchedule: { watering: 7, fertilizing: 30 },
    growthLog: [
      { date: '2023-01-20', imageId: 'growth-log-1', notes: 'First sprout appeared!' },
      { date: '2023-03-05', imageId: 'growth-log-2', notes: 'Repotted into a larger container.' },
      { date: '2023-06-10', imageId: 'monstera-1', notes: 'Looking healthy and vibrant.' },
    ],
  },
  {
    id: '2',
    name: 'Severus',
    species: 'Sansevieria trifasciata',
    purchaseDate: '2022-11-01',
    imageId: 'snake-plant-1',
    careSchedule: { watering: 21, fertilizing: 60 },
    growthLog: [],
  },
  {
    id: '3',
    name: 'Figgy',
    species: 'Ficus lyrata',
    purchaseDate: '2023-05-20',
    imageId: 'fiddle-leaf-fig-1',
    careSchedule: { watering: 10, fertilizing: 21 },
    growthLog: [],
  },
   {
    id: '4',
    name: 'Goldie',
    species: 'Epipremnum aureum',
    purchaseDate: '2023-08-01',
    imageId: 'pothos-1',
    careSchedule: { watering: 12, fertilizing: 45 },
    growthLog: [],
  },
];

export const forumPosts: ForumPost[] = [
  {
    id: 'forum-1',
    title: 'Why are my Monstera\'s leaves turning yellow?',
    author: 'NewbieGardener',
    authorAvatarId: 'user-avatar-1',
    date: '2024-07-20',
    content: 'I just got this Monstera a month ago and some of the lower leaves are starting to turn yellow. I\'m watering it once a week. Is that too much or too little? Any advice would be appreciated!',
    plantImageId: 'monstera-1',
    replies: [
      { id: 'reply-1', author: 'PlantPro', authorAvatarId: 'user-avatar-2', date: '2024-07-20', content: 'Yellowing lower leaves often means overwatering. Let the top 2 inches of soil dry out completely before watering again. Monsteras prefer to be a bit on the dry side.' },
      { id: 'reply-2', author: 'LeafyGreen', authorAvatarId: 'user-avatar-3', date: '2024-07-21', content: 'I agree with @PlantPro. Also check for drainage. If the pot doesn\'t have a hole, the roots might be sitting in water.' },
    ],
  },
  {
    id: 'forum-2',
    title: 'Can anyone identify this plant?',
    author: 'MysteryPlant',
    authorAvatarId: 'user-avatar-3',
    date: '2024-07-18',
    content: 'Found this at a local market with no tag. It has these beautiful variegated leaves. Any ideas what it could be?',
    plantImageId: 'unknown-plant-1',
    replies: [],
  },
];

export const careTasks: CareTask[] = [
  { id: 'task-1', plantId: '1', plantName: 'Monty', plantImageId: 'monstera-1', type: 'watering', dueDate: format(add(today, { days: 2 }), 'yyyy-MM-dd') },
  { id: 'task-2', plantId: '3', plantName: 'Figgy', plantImageId: 'fiddle-leaf-fig-1', type: 'watering', dueDate: format(add(today, { days: 4 }), 'yyyy-MM-dd') },
  { id: 'task-3', plantId: '1', plantName: 'Monty', plantImageId: 'monstera-1', type: 'fertilizing', dueDate: format(add(today, { days: 15 }), 'yyyy-MM-dd') },
  { id: 'task-4', plantId: '2', plantName: 'Severus', plantImageId: 'snake-plant-1', type: 'watering', dueDate: format(add(today, { days: 18 }), 'yyyy-MM-dd') },
];

export const encyclopediaEntries: EncyclopediaEntry[] = [
  {
    id: 'enc-1',
    species: 'Monstera Deliciosa',
    commonName: 'Swiss Cheese Plant',
    imageId: 'monstera-1',
    description: 'Monstera deliciosa, the Swiss cheese plant, is a species of flowering plant native to tropical forests of southern Mexico, south to Panama. It has been introduced to many tropical areas, and has become a mildly invasive species in Hawaii, Seychelles, Ascension Island and the Society Islands.',
    careInstructions: {
      light: 'Bright, indirect light. Can tolerate lower light, but growth may be slower.',
      water: 'Water when the top 2-3 inches of soil are dry. Avoid overwatering.',
      soil: 'Well-draining potting mix. A mix of peat, pine bark, and perlite is ideal.',
      fertilizer: 'Feed with a balanced liquid fertilizer every 4-6 weeks during the growing season (spring and summer).',
    },
  },
  {
    id: 'enc-2',
    species: 'Sansevieria trifasciata',
    commonName: 'Snake Plant',
    imageId: 'snake-plant-1',
    description: 'Sansevieria trifasciata is a species of flowering plant in the family Asparagaceae, native to tropical West Africa from Nigeria east to the Congo. It is most commonly known as the snake plant, Saint George\'s sword, mother-in-law\'s tongue, and viper\'s bowstring hemp, among other names.',
    careInstructions: {
      light: 'Prefers bright, indirect light but is extremely tolerant of low light conditions.',
      water: 'Drought-tolerant. Water thoroughly, then allow the soil to dry out completely before watering again. Reduce watering in winter.',
      soil: 'Fast-draining cactus or succulent mix.',
      fertilizer: 'Feed with a cactus/succulent fertilizer once or twice during the growing season.',
    },
  },
  {
    id: 'enc-3',
    species: 'Ficus lyrata',
    commonName: 'Fiddle-Leaf Fig',
    imageId: 'fiddle-leaf-fig-1',
    description: 'Ficus lyrata, commonly known as the fiddle-leaf fig, is a species of flowering plant in the mulberry and fig family Moraceae. It is native to western Africa, from Cameroon west to Sierra Leone, where it grows in lowland tropical rainforest. It can grow up to 12–15 m (39–49 ft) tall.',
    careInstructions: {
      light: 'Bright, filtered light is crucial. Avoid direct, intense sunlight which can scorch the leaves.',
      water: 'Water when the top inch of soil is dry. They are sensitive to both over- and under-watering.',
      soil: 'Well-draining, nutrient-rich potting soil.',
      fertilizer: 'Fertilize monthly during the growing season with a high-nitrogen fertilizer.',
    },
  },
];
