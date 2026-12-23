import { createFileRoute } from '@tanstack/react-router';
import { StyleB } from '@/styles/style-b/StyleB';
import { pageMeta } from '@/components/pinfo/Content';
export const Route = createFileRoute('/style-b')({ head: () => pageMeta('晴空慢生活'), component: StyleB });
