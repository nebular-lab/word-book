import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type FullPageSpinnerProps = {
  className?: string;
};

function FullPageSpinner({ className }: FullPageSpinnerProps) {
  return (
    <div
      className={cn(
        "flex w-full h-full items-center justify-center",
        className,
      )}
    >
      <Spinner className="size-10" />
    </div>
  );
}

export { FullPageSpinner };
