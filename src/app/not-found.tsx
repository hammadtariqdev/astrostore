import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-xl place-content-center px-4 text-center">
      <h1 className="font-display text-5xl font-medium text-forest-deep">Page not found</h1>
      <p className="mt-3 text-mute">The page you are looking for does not exist or has moved.</p>
      <Button asChild className="mx-auto mt-6 h-12 rounded-full px-7 text-base">
        <Link href="/shop">Browse products</Link>
      </Button>
    </div>
  );
}
