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
import { dec11APosts } from './posts-dec11-a.mjs';
import { dec11BPosts } from './posts-dec11-b.mjs';
import { dec11CPosts } from './posts-dec11-c.mjs';
import { dec11DPosts } from './posts-dec11-d.mjs';
import { dec11EPosts } from './posts-dec11-e.mjs';
import { dec11FPosts } from './posts-dec11-f.mjs';
import { dec11GPosts } from './posts-dec11-g.mjs';
import { dec11HPosts } from './posts-dec11-h.mjs';
import { dec14Posts } from './posts-dec14.mjs';
import { dec14bPosts } from './posts-dec14b.mjs';
import { dec14BPosts } from './posts-dec14-b.mjs';
import { dec15Posts } from './posts-dec15.mjs';
import { dec15bPosts } from './posts-dec15-b.mjs';
import { dec16Posts } from './posts-dec16.mjs';
import { dec16KwAPosts } from './posts-dec16-kw-a.mjs';
import { dec16KwBPosts } from './posts-dec16-kw-b.mjs';
import { dec16KwCPosts } from './posts-dec16-kw-c.mjs';
import { dec16KwDPosts } from './posts-dec16-kw-d.mjs';
import { dec16KwEPosts } from './posts-dec16-kw-e.mjs';
import { dec16KwFPosts } from './posts-dec16-kw-f.mjs';
import { dec16KwGPosts } from './posts-dec16-kw-g.mjs';
import { dec16KwHPosts } from './posts-dec16-kw-h.mjs';
import { dec17InfoAPosts } from './posts-dec17-info-a.mjs';
import { dec17InfoBPosts } from './posts-dec17-info-b.mjs';
import { dec17InfoCPosts } from './posts-dec17-info-c.mjs';
import { dec16WeatherPosts } from './posts-dec16-weather.mjs';
import { dec17Posts } from './posts-dec17.mjs';
import { dec22Posts } from './posts-dec22.mjs';
import { dec24Posts } from './posts-dec24.mjs';
import { dec24EveningPosts } from './posts-dec24-evening.mjs';
import { dec25MorningPosts } from './posts-dec25-morning.mjs';
import { dec25MiddayPosts } from './posts-dec25-midday.mjs';
import { dec25EveningPosts } from './posts-dec25-evening.mjs';
import { dec26MorningPosts } from './posts-dec26-morning.mjs';
import { dec27EveningPosts } from './posts-dec27-evening.mjs';
import { dec28MorningPosts } from './posts-dec28-morning.mjs';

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
  ...dec11APosts,
  ...dec11BPosts,
  ...dec11CPosts,
  ...dec11DPosts,
  ...dec11EPosts,
  ...dec11FPosts,
  ...dec11GPosts,
  ...dec11HPosts,
  ...dec14Posts,
  ...dec14bPosts,
  ...dec14BPosts,
  ...dec15Posts,
  ...dec15bPosts,
  ...dec16Posts,
  ...dec16KwAPosts,
  ...dec16KwBPosts,
  ...dec16KwCPosts,
  ...dec16KwDPosts,
  ...dec16KwEPosts,
  ...dec16KwFPosts,
  ...dec16KwGPosts,
  ...dec16KwHPosts,
  ...dec17InfoAPosts,
  ...dec17InfoBPosts,
  ...dec17InfoCPosts,
  ...dec16WeatherPosts,
  ...dec17Posts,
  ...dec22Posts,
  ...dec24Posts,
  ...dec24EveningPosts,
  ...dec25MorningPosts,
  ...dec25MiddayPosts,
  ...dec25EveningPosts,
  ...dec26MorningPosts,
  ...dec27EveningPosts,
  ...dec28MorningPosts,
]
  // 최신순
  .sort((a, b) => b.date.localeCompare(a.date));

