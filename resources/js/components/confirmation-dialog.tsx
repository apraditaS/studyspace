import { AlertTriangle, LoaderCircle, Trash2 } from 'lucide-react';
import { useRef } from 'react';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type ConfirmationDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'default' | 'destructive';
    isProcessing?: boolean;
    onConfirm: () => void;
};

export default function ConfirmationDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    variant = 'default',
    isProcessing = false,
    onConfirm,
}: ConfirmationDialogProps) {
    const cancelButtonRef = useRef<HTMLButtonElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    const isDestructive = variant === 'destructive';
    const Icon = isDestructive ? Trash2 : AlertTriangle;

    function handleOpenChange(nextOpen: boolean) {
        if (isProcessing && !nextOpen) {
            return;
        }

        onOpenChange(nextOpen);
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent
                role="alertdialog"
                showCloseButton={false}
                className="sm:max-w-md"
                aria-busy={isProcessing}
                onOpenAutoFocus={(event) => {
                    event.preventDefault();

                    previousFocusRef.current =
                        document.activeElement instanceof HTMLElement
                            ? document.activeElement
                            : null;

                    cancelButtonRef.current?.focus();
                }}
                onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    previousFocusRef.current?.focus();
                }}
                onPointerDownOutside={(event) => {
                    event.preventDefault();
                }}
                onEscapeKeyDown={(event) => {
                    if (isProcessing) {
                        event.preventDefault();
                    }
                }}
            >
                <div
                    className={cn(
                        'flex size-12 items-center justify-center rounded-full',
                        isDestructive
                            ? 'bg-red-100 text-error dark:bg-red-950 dark:text-red-300'
                            : 'bg-lime text-forest',
                    )}
                >
                    <Icon className="size-6" aria-hidden="true" />
                </div>

                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>

                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>

                <DialogFooter>
                    <Button
                        ref={cancelButtonRef}
                        type="button"
                        variant="outline"
                        disabled={isProcessing}
                        onClick={() => handleOpenChange(false)}
                    >
                        {cancelLabel}
                    </Button>

                    <Button
                        type="button"
                        variant={isDestructive ? 'destructive' : 'default'}
                        disabled={isProcessing}
                        onClick={() => {
                            if (!isProcessing) {
                                onConfirm();
                            }
                        }}
                    >
                        {isProcessing && (
                            <LoaderCircle
                                className="size-4 animate-spin motion-reduce:animate-none"
                                aria-hidden="true"
                            />
                        )}

                        {isProcessing ? 'Processing...' : confirmLabel}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
