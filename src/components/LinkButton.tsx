import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  href: string;
  label: string;
  external?: boolean;
}

export function LinkButton({ href, label, external = false }: Props) {
  return (
    <Button asChild>
      <a href={href}>
        {label}
        {external && <ArrowUpRight size={16} aria-hidden="true" />}
      </a>
    </Button>
  );
}
