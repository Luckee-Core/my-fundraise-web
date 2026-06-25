'use client';

import { GRAPHICS_PATH } from '@/config/routes';
import { useRegisterBreadcrumbTrail } from '@/utils/navigation';
import { GraphicsListHeader } from './header';
import { GraphicsListCreateModal } from './header/create';
import { GraphicsTable } from './table';

/**
 * Graphics list — table of layout projects with Cursor TSX generation.
 */
export const GraphicsListPage = () => {
  useRegisterBreadcrumbTrail(
    () => [{ label: 'Graphics', href: GRAPHICS_PATH }],
    [],
  );

  return (
    <div className={styles.routeShell}>
      <GraphicsListHeader />
      <div className={styles.itemsBody}>
        <GraphicsTable />
      </div>
      <GraphicsListCreateModal />
    </div>
  );
};

const styles = {
  routeShell: `flex w-full min-w-0 flex-col`,
  itemsBody: `flex min-w-0 flex-col gap-2 px-4 pb-8 pt-1`,
};
