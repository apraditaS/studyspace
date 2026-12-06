import { Link } from '@inertiajs/react';
import { Fragment } from 'react';

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

type BreadcrumbsProps = {
    breadcrumbs: BreadcrumbItemType[];
};

export function Breadcrumbs({ breadcrumbs }: BreadcrumbsProps) {
    if (breadcrumbs.length === 0) {
        return null;
    }

    return (
        <Breadcrumb className="min-w-0">
            <BreadcrumbList className="flex-nowrap gap-2">
                {breadcrumbs.map((item, index) => {
                    const isLast = index === breadcrumbs.length - 1;

                    return (
                        <Fragment key={index}>
                            <BreadcrumbItem
                                className={
                                    isLast
                                        ? 'min-w-0'
                                        : 'hidden shrink-0 sm:inline-flex'
                                }
                            >
                                {isLast ? (
                                    <BreadcrumbPage
                                        className="truncate font-semibold"
                                        title={item.title}
                                    >
                                        {item.title}
                                    </BreadcrumbPage>
                                ) : (
                                    <BreadcrumbLink
                                        asChild
                                        className="font-medium"
                                    >
                                        <Link href={item.href}>
                                            {item.title}
                                        </Link>
                                    </BreadcrumbLink>
                                )}
                            </BreadcrumbItem>

                            {!isLast && (
                                <BreadcrumbSeparator className="hidden sm:block" />
                            )}
                        </Fragment>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
