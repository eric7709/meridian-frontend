import { Suspense } from "react";
import FeePaymentCallbackScreen from "@/screens/Student/FeePaymentCallbackScreen/ui/FeePaymentCallbackScreen";

export default function Page() {
  return <Suspense fallback={null}><FeePaymentCallbackScreen /></Suspense>;
}
