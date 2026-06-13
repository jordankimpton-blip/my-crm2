import type { Metadata } from "next";
import FinanceApp from "@/components/finance/FinanceApp";

export const metadata: Metadata = {
  title: "Finance Academy — CFA Level 1",
  description: "Mobile finance learning app covering CFA Level 1 curriculum",
};

export default function FinancePage() {
  return <FinanceApp />;
}
