import { BackToHomeButton } from "@/components/back-to-home-button";
import { CreateWordForm } from "./components/form";

export default function CreatePage() {
  return (
    <section className="mx-auto  w-full max-w-4xl items-start justify-center px-6 py-12 space-y-4">
      <BackToHomeButton />
      <CreateWordForm />
    </section>
  );
}
