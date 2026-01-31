"use client";

// Academic project – payments removed

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Dispatch, ReactNode, SetStateAction, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import NewPlanForm from "@/components/NewPlanForm";
import { Backpack, Sparkles } from "lucide-react";

// Academic project – CreditsDrawerWithDialog removed (no longer needed)
export const CreditsDrawerWithDialog = () => {
  // Academic project – payments removed, show simple demo badge instead
  return (
    <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm">
      <Sparkles className="w-4 h-4" />
      <span>Free Demo</span>
    </div>
  );
};

export const GeneratePlanDrawerWithDialog = () => {
  // Academic project – credit check removed, always allow plan creation
  const dialogTriggerBtn = (
    <Button
      aria-label={`open dialog button for Create Travel Plan`}
      className="bg-blue-500  hover:bg-blue-600 text-white flex gap-1 justify-center items-center"
    >
      <Backpack className="h-4 w-4" />
      <span>Create Travel Plan</span>
    </Button>
  );
  return (
    <DrawerWithDialog dialogTriggerBtn={dialogTriggerBtn}>
      {({ setOpen }) => (
        <>
          <DialogHeader>
            <DialogTitle>Create Travel Plan</DialogTitle>
            {/* Academic project – unlimited usage notice */}
            <p className="text-sm text-muted-foreground">
              Free academic demo – unlimited usage
            </p>
          </DialogHeader>
          <NewPlanForm closeModal={setOpen} />
        </>
      )}
    </DrawerWithDialog>
  );
};

const DrawerWithDialog = ({
  dialogTriggerBtn,
  children,
}: {
  dialogTriggerBtn: ReactNode;
  children:
  | React.ReactNode
  | ((props: {
    setOpen: Dispatch<SetStateAction<boolean>>;
  }) => React.ReactNode);
}) => {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const renderContent = () => {
    if (typeof children === "function") {
      return children({ setOpen });
    }
    return children;
  };

  if (isDesktop) {
    return (
      <>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>{dialogTriggerBtn}</DialogTrigger>
          <DialogContent className="max-w-xl">{renderContent()}</DialogContent>
        </Dialog>
      </>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{dialogTriggerBtn}</DrawerTrigger>
      <DrawerContent className="flex flex-col gap-10 p-5">
        {renderContent()}
      </DrawerContent>
    </Drawer>
  );
};

export default DrawerWithDialog;
