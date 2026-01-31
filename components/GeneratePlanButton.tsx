"use client";
import { Button } from "@/components/ui/button";
import useAuth from "@/hooks/useAuth";

const GeneratePlanButton = () => {
  const { openSignInPopupOrDirect, isAuthenticated } = useAuth();
  return (
    <Button
      aria-label="generate plan"
      onClick={openSignInPopupOrDirect}
      variant="default"
      className="bg-blue-500 text-white
                 hover:bg-blue-700
                  text-sm
                  font-semibold rounded-3xl"
    >
      {/* Academic project – payments removed */}
      {isAuthenticated ? "Go to Dashboard" : "Try Now - Free Demo"}
    </Button>
  );
};

export default GeneratePlanButton;
