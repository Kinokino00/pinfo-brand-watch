import { createFileRoute } from '@tanstack/react-router';
import { StyleD } from '@/styles/style-d/StyleD';
import { pageMeta } from '@/components/pinfo/Content';
export const Route = createFileRoute('/style-d')({ head: () => pageMeta('城市新鮮誌'), component: StyleD });
