import { CustomerAvatar } from "@/components/customer-avatar";
import { CustomerMemorySections } from "@/components/customer-memory";
import { Chip, StatusBadge } from "@/components/status-badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Customer } from "@/data/mockCustomers";
import { getCustomerMemory } from "@/data/mockMemories";

export function CustomerProfileSheet({
  customer,
  onClose,
}: {
  customer: Customer | null;
  onClose: () => void;
}) {
  return (
    <Sheet open={customer !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        {customer && (
          <>
            <SheetHeader className="text-left">
              <div className="flex items-center gap-3">
                <CustomerAvatar name={customer.name} size="lg" />
                <div className="min-w-0">
                  <SheetTitle className="truncate">{customer.name}</SheetTitle>
                  <SheetDescription className="truncate">
                    {customer.id} • {customer.email}
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Chip>{customer.accountType}</Chip>
              <StatusBadge status={customer.status} />
              <span className="text-xs text-muted-foreground">Customer since {customer.since}</span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border p-3">
                <dt className="text-xs text-muted-foreground">Interactions</dt>
                <dd className="text-lg font-semibold">{customer.interactions}</dd>
              </div>
              <div className="rounded-lg border border-border p-3">
                <dt className="text-xs text-muted-foreground">Issues</dt>
                <dd className="text-lg font-semibold">{customer.issues}</dd>
              </div>
            </dl>

            <h2 className="mb-3 mt-6 text-sm font-semibold">Interaction history and memory</h2>
            <CustomerMemorySections memory={getCustomerMemory(customer)} />
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
