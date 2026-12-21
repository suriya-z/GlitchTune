// The posts drawn from data, by slug. The router, the sitemap and the post page all read this list.
import type { BlogPost } from './types';
import guide from './ai-phone-agent-for-small-business';
import questions from './questions-to-ask-ai-receptionist-vendor';
import missedCalls from './why-businesses-still-lose-customers-after-missed-calls';

export const blogPosts: BlogPost[] = [questions, guide, missedCalls];
