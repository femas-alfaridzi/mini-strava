"use client";

import { Trash2 } from "lucide-react";

import { deleteActivityAction } from "@/actions/activity-actions";
import {
  AlertDialog,
  AlertDialogActionButton,
  AlertDialogCancelButton,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type DeleteActivityButtonProps = {
  activityId: string;
};

export function DeleteActivityButton({ activityId }: DeleteActivityButtonProps) {
  const deleteAction = deleteActivityAction.bind(null, activityId);

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm">
          <Trash2 className="size-4" />
          Hapus
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus aktivitas ini?</AlertDialogTitle>
          <AlertDialogDescription>
            Tindakan ini tidak bisa dibatalkan dan aktivitas akan dihapus permanen.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancelButton>Batal</AlertDialogCancelButton>
          <form action={deleteAction}>
            <AlertDialogActionButton type="submit">Ya, hapus</AlertDialogActionButton>
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
