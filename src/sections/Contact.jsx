import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaRetweet,
  FaXing,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { sendContact } from "../services/apiContact";

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { mutate: sendMessage, isLoading } = useMutation({
    mutationFn: sendContact,
    onSuccess: () => {
      toast.success("Message sent successfully!");
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  function onSubmit(data) {
    sendMessage(data);
  }

  return (
    <section id="contact" className="relative py-20 bg-transparent">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
        <div className="bg-white shadow-xl rounded-xl p-8 max-w-lg mx-auto order-1">
          <h2 className="text-2xl font-bold mb-2 text-stone-700">
            Get in Touch
          </h2>
          <p className="text-stone-600 mb-6">
            We’d love to hear from you! Fill out the form below or reach out to
            us on social media.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg p-3 focus:ring-2 text-stone-700 focus:ring-orange-500"
                disabled={isLoading}
                {...register("name", { required: "Name is required" })}
              />
              {errors?.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-lg p-3 focus:ring-2 text-stone-700 focus:ring-orange-500"
                disabled={isLoading}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              {errors?.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border rounded-lg p-3 focus:ring-2 text-stone-700 focus:ring-orange-500"
                disabled={isLoading}
                {...register("message", { required: "Message is required" })}
              />
              {errors?.message && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isLoading}
              className="w-full cursor-pointer bg-orange-600 text-white py-3 rounded-lg shadow-md hover:bg-orange-700 transition disabled:opacity-70"
            >
              Send Message
            </motion.button>
          </form>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-6">
            <motion.a
              href="https://www.facebook.com/Thelittlemummygame/"
              target="_blank"
              className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full shadow hover:scale-110 transition"
              whileHover={{ rotate: 10 }}
            >
              <FaFacebookF />
            </motion.a>
            <motion.a
              href="https://youtube.com/@thelittlemummygame"
              className="w-10 h-10 flex items-center justify-center bg-red-800 text-white rounded-full shadow hover:scale-110 transition"
              whileHover={{ rotate: 10 }}
            >
              <FaYoutube />
            </motion.a>
            <motion.a
              href="https://tiktok.com/@thelittlemummygame"
              className="w-10 h-10 flex items-center justify-center bg-stone-950 text-white rounded-full shadow hover:scale-110 transition"
              whileHover={{ rotate: 10 }}
            >
              <FaTiktok />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/Thelittlemummygame/"
              target="_blank"
              className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-pink-500 to-yellow-500 text-white rounded-full shadow hover:scale-110 transition"
              whileHover={{ rotate: 10 }}
            >
              <FaInstagram />
            </motion.a>
            {/* <motion.a
              href="#"
              className="w-10 h-10 flex items-center justify-center bg-sky-600 text-white rounded-full shadow hover:scale-110 transition"
              whileHover={{ rotate: 10 }}
            >
              <FaLinkedinIn />
            </motion.a> */}
          </div>

          {/* Email */}
          <div className="mt-4 flex justify-center items-center text-stone-600">
            <FaEnvelope className="mr-2" />
            <a
              href="mailto:info@thelittlemummy.com"
              className="hover:underline"
            >
              info@thelittlemummy.com
            </a>
          </div>
        </div>

        <div className="flex justify-center order-0">
          <img
            src="/character-set.png"
            alt="Contact character"
            className=" md:max-w-sm drop-shadow-lg max-w-[150px]"
          />
        </div>
      </div>
    </section>
  );
}
