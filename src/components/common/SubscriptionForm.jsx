import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { MailIcon } from "lucide-react";

import Form from "./Form";
import FormRow from "./Form.Row";
import { useCreateSubsciption } from "../../features/subscription/useCreateSubscription";

export default function SubscriptionForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { isCreating, subscriptionToCreate } = useCreateSubsciption();

  function onSubmit(data) {
    subscriptionToCreate(data, {
      onSuccess: () => reset(),
    });
  }

  return (
    <motion.section
      className="px-6 pb-16 text-stone-800"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-6xl rounded-3xl bg-white/50 shadow px-8 py-3 md:p-12">
        <div className="grid md:grid-cols-2 gap-5 md:gap-14 items-center">
          <div className="flex justify-center gap-2 items-end">
            <img
              src="/character-set.png"
              alt="Character"
              className="max-w-[100px] md:max-w-[380px]"
            />
            <div className="block md:hidden">
              <h2 className="font-bold text-gray-800">
                Get 20% OFF on Launch Day!
              </h2>
            </div>
          </div>
          <div className="block md:hidden">
            <p className="text-stone-800 whitespace-nowrap">
              Join the waitlist to be the first to play
            </p>
          </div>
          <div>
            <div className=" hidden md:block">
              <h2 className="text-xl md:text-4xl font-bold text-gray-800">
                Get 20% OFF on Launch Day !
              </h2>

              <p className="text-stone-800 mt-3 mb-6">
                Join the waitlist to be the first to play
              </p>
            </div>

            <div className={isCreating ? "pointer-events-none opacity-90" : ""}>
              <Form
                onSubmit={handleSubmit(onSubmit)}
                isLoading={isCreating}
                submitLabel="Notify Me at Launch"
                className="items-stretch"
              >
                <FormRow error={errors?.email?.message} leftIcon={<MailIcon />}>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    disabled={isCreating}
                    className="
                      w-full p-4 pl-11 rounded-lg border border-gray-300
                      focus:outline-none focus:ring-2 focus:ring-orange-500
                      disabled:bg-gray-100
                    "
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                  />
                </FormRow>
              </Form>
            </div>
          </div>
        </div>

        <div className="mt-5 w-full">
          <h4 className="text-center font-bold text-2xl">
            Limited early rewards available.
          </h4>
        </div>
      </div>
    </motion.section>
  );
}
