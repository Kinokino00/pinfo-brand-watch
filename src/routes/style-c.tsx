import { createFileRoute } from '@tanstack/react-router';
import { StyleC } from '@/styles/style-c/StyleC';
import { pageMeta } from '@/components/pinfo/Content';
export const Route = createFileRoute('/style-c')({ head: () => pageMeta('俐落情報格'), component: StyleC });
