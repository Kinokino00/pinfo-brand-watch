import { createFileRoute } from '@tanstack/react-router';
import { StyleA } from '@/styles/style-a/StyleA';
import { pageMeta } from '@/components/pinfo/Content';
export const Route = createFileRoute('/style-a')({ head: () => pageMeta('溫暖編輯風'), component: StyleA });
