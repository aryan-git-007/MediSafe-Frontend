import React from 'react'
import { Dialog, DialogContent, DialogClose } from './ui/Dialog'
import Button from './ui/Button'

/**
 * Pre-wired confirmation dialog for destructive actions.
 *
 * Props:
 *   open          – controlled open state
 *   onOpenChange  – setter
 *   title         – dialog heading
 *   description   – supporting copy
 *   confirmLabel  – label for the confirm button  (default: "Confirm")
 *   cancelLabel   – label for the cancel button   (default: "Cancel")
 *   onConfirm     – called when confirm is clicked
 *   destructive   – if true, confirm button uses destructive variant
 *   loading       – shows spinner on confirm button
 */
export default function ConfirmDialog({
  open,
  onOpenChange,
  title = 'Are you sure?',
  description,
  confirmLabel = 'Confirm',
  cancelLabel  = 'Cancel',
  onConfirm,
  destructive  = true,
  loading      = false,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={title} description={description} showClose={false}>
        <div className="flex flex-col-reverse sm:flex-row gap-3 mt-2">
          <DialogClose asChild>
            <Button variant="secondary" className="flex-1 justify-center">
              {cancelLabel}
            </Button>
          </DialogClose>

          <Button
            variant={destructive ? 'destructive' : 'primary'}
            className="flex-1 justify-center"
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
