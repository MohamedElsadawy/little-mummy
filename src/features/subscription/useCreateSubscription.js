import { useMutation } from "@tanstack/react-query";
import { createSubscription } from "../../services/apiSubscription";
import toast from "react-hot-toast";

export function useCreateSubsciption() {
  const {
    mutate: subscriptionToCreate,
    isPending: isCreating, // 👈 مهم جدًا
  } = useMutation({
    mutationFn: createSubscription,
    onSuccess: () => {
      toast.success("Subscription successful!");
    },
    onError: (err) => {
      toast.error(err?.message || "Something went wrong");
    },
  });

  return { isCreating, subscriptionToCreate };
}
