import { washerPosts } from './posts-washer.mjs';
import { airconPosts } from './posts-aircon.mjs';
import { fridgePosts } from './posts-fridge.mjs';
import { commonPosts } from './posts-common.mjs';
import { tvPosts } from './posts-tv.mjs';
import { cleanerPosts } from './posts-cleaner.mjs';
import { kitchenPosts } from './posts-kitchen.mjs';
import { digitalPosts } from './posts-digital.mjs';
import { heatingPosts } from './posts-heating.mjs';
import { dishwasherPosts } from './posts-dishwasher.mjs';
import { nov15Posts } from './posts-nov15.mjs';
import { dec02APosts } from './posts-dec02-a.mjs';
import { dec02BPosts } from './posts-dec02-b.mjs';
import { dec02CPosts } from './posts-dec02-c.mjs';
import { dec05Posts } from './posts-dec05.mjs';
import { dec10Posts } from './posts-dec10.mjs';

export const posts = [
  ...washerPosts,
  ...airconPosts,
  ...fridgePosts,
  ...commonPosts,
  ...tvPosts,
  ...cleanerPosts,
  ...kitchenPosts,
  ...digitalPosts,
  ...heatingPosts,
  ...dishwasherPosts,
  ...nov15Posts,
  ...dec02APosts,
  ...dec02BPosts,
  ...dec02CPosts,
  ...dec05Posts,
  ...dec10Posts,
]
  // 최신순
  .sort((a, b) => b.date.localeCompare(a.date));

