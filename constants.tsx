
import { Book, SubscriptionPlan, FAQ } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Hungry Caterpillar',
    author: 'Eric Carle',
    description: 'A classic story about a caterpillar that eats its way through various foods before becoming a butterfly.',
    category: 'Picture Books',
    ageGroup: '0-3 years',
    rentPrice: 50,
    imageUrls: ['https://picsum.photos/seed/caterpillar/400/600', 'https://picsum.photos/seed/cat2/400/600'],
    stock: 5
  },
  {
    id: '2',
    title: 'Where the Wild Things Are',
    author: 'Maurice Sendak',
    description: "Max, a young boy dressed in a wolf suit, sails to an island where he becomes the king of a group of wild creatures.",
    category: 'Adventure',
    ageGroup: '4-7 years',
    rentPrice: 60,
    imageUrls: ['https://picsum.photos/seed/wildthings/400/600', 'https://picsum.photos/seed/wild2/400/600'],
    stock: 3
  },
  {
    id: '3',
    title: 'Goodnight Moon',
    author: 'Margaret Wise Brown',
    description: 'A soothing bedtime story about a bunny saying goodnight to everything in its room.',
    category: 'Bedtime Stories',
    ageGroup: '0-3 years',
    rentPrice: 40,
    imageUrls: ['https://picsum.photos/seed/goodnight/400/600'],
    stock: 10
  },
  {
    id: '4',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    description: 'The first installment of the magical journey of a young wizard.',
    category: 'Fantasy',
    ageGroup: '8-12 years',
    rentPrice: 100,
    imageUrls: ['https://picsum.photos/seed/harry/400/600', 'https://picsum.photos/seed/magic1/400/600', 'https://picsum.photos/seed/wand/400/600'],
    stock: 2
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan_basic',
    name: 'Sprout',
    booksPerMonth: 4,
    pricePerYear: 1000,
    features: ['4 Books per Month', 'Free Home Delivery', 'Basic Sanitization', 'Annual Membership']
  },
  {
    id: 'plan_standard',
    name: 'Seedling',
    booksPerMonth: 5,
    pricePerYear: 1200,
    features: ['5 Books per Month', 'Priority Delivery', 'UV Sanitization', 'Flexible Swaps', 'Annual Membership']
  },
  {
    id: 'plan_premium',
    name: 'Bloom',
    booksPerMonth: 6,
    pricePerYear: 1400,
    features: ['6 Books per Month', 'VIP Support', 'Brand New Releases', 'Keep for 45 Days', 'Annual Membership']
  }
];

export const FAQS: FAQ[] = [
  {
    question: "How does the book swap process work?",
    answer: "Every month, based on your plan, you pick your favorite books from our catalogue. We deliver the new set and collect the previous month's books right from your doorstep!"
  },
  {
    question: "What if my child accidentally damages a book?",
    answer: "We understand that children can be enthusiastic readers! Minor wear and tear is expected. For major damages like torn pages or water damage, we may charge a small replacement fee."
  },
  {
    question: "Are the books sanitized?",
    answer: "Yes! Every book goes through a rigorous UV-C sanitization and cleaning process before reaching your home to ensure total safety for your child."
  },
  {
    question: "Can I pause my subscription during vacations?",
    answer: "Absolutely. You can pause your subscription for up to 2 months a year through your dashboard, and we'll extend your membership period accordingly."
  },
  {
    question: "Is there any security deposit?",
    answer: "No, we trust our community of parents. There are no hidden charges or security deposits required for any of our annual plans."
  }
];

export const CATEGORIES = ['Picture Books', 'Adventure', 'Bedtime Stories', 'Fantasy', 'Educational'];
export const AGE_GROUPS = ['0-3 years', '4-7 years', '8-12 years', 'Young Adult'];

export const FRANCHISES = [
  { name: 'Noddy', color: 'bg-blue-500', icon: '🚙' },
  { name: 'Peppa Pig', color: 'bg-pink-400', icon: '🐷' },
  { name: 'Famous Five', color: 'bg-green-600', icon: '🔍' },
  { name: 'Time Warner', color: 'bg-slate-800', icon: '🎬' },
  { name: 'Harry Potter', color: 'bg-amber-700', icon: '⚡' },
  { name: 'Disney', color: 'bg-sky-600', icon: '🏰' },
  { name: 'Marvel Kids', color: 'bg-red-600', icon: '🦸' },
  { name: 'National Geographic', color: 'bg-yellow-500', icon: '🌍' }
];
