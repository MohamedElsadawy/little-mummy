import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  {
    id: 1,
    title: "first",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..." +
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
    image: "/motions/character-walk.gif",
    animationDirection: "left",
  },
  {
    id: 2,
    title: "second",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..." +
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
    image: "/character-face.png",
    animationDirection: "up",
  },
  {
    id: 3,
    title: "3rd",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..." +
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...",
    image: "/character-set.png",
    animationDirection: "left",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(1);
  const [tabsHeight, setTabsHeight] = useState("auto");
  const tabsRef = useRef(null);

  useEffect(() => {
    if (tabsRef.current) {
      setTabsHeight(tabsRef.current.offsetHeight + "px");
    }
  }, [activeTab]);

  const currentTab = tabs.find((tab) => tab.id === activeTab);

  const getAnimation = (direction) => {
    switch (direction) {
      case "left":
        return {
          initial: { x: -30, opacity: 0, scale: 0.95 },
          animate: { x: 0, opacity: 1, scale: 1 },
          exit: { x: 30, opacity: 0, scale: 0.95 },
        };
      case "right":
        return {
          initial: { x: 30, opacity: 0, scale: 0.95 },
          animate: { x: 0, opacity: 1, scale: 1 },
          exit: { x: -30, opacity: 0, scale: 0.95 },
        };
      case "up":
        return {
          initial: { y: -30, opacity: 0, scale: 0.95 },
          animate: { y: 0, opacity: 1, scale: 1 },
          exit: { y: 30, opacity: 0, scale: 0.95 },
        };
      case "down":
        return {
          initial: { y: 30, opacity: 0, scale: 0.95 },
          animate: { y: 0, opacity: 1, scale: 1 },
          exit: { y: -30, opacity: 0, scale: 0.95 },
        };
      default:
        return {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: 0.95 },
        };
    }
  };

  const animation = getAnimation(currentTab.animationDirection);

  return (
    <motion.section
      className="w-full py-16 px-6 md:px-12"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start">
        {/* Image - Mobile: fixed height */}
        <div
          className="order-1 md:order-2 flex items-center justify-center w-full"
          style={{ height: window.innerWidth >= 768 ? tabsHeight : "auto" }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTab.id}
              src={currentTab.image}
              alt={currentTab.title}
              initial={animation.initial}
              animate={animation.animate}
              exit={animation.exit}
              transition={{ duration: 0.5 }}
              className="w-auto object-contain h-40 sm:h-56 md:h-auto max-h-full"
            />
          </AnimatePresence>
        </div>

        {/* Tabs List */}
        <div
          ref={tabsRef}
          className="flex-[2] min-w-[350px] order-2 md:order-1 flex flex-col"
        >
          {tabs.map((tab) => (
            <div key={tab.id} className="border-b">
              <motion.button
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`flex w-full items-center justify-between p-4 text-left transition rounded
                  ${
                    activeTab === tab.id
                      ? "bg-(--custom-brand-orang) text-stone-300 font-semibold"
                      : "bg-(--custom-brand-orang) hover:bg-(--custom-brand-orang)"
                  }`}
              >
                <span>{tab.title}</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activeTab === tab.id ? "eye-open" : "eye-closed"}
                    src={
                      activeTab === tab.id
                        ? "/icons/eye-open.png"
                        : "/icons/eye-closed.png"
                    }
                    alt="eye icon"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="w-8 h-8 ml-2"
                  />
                </AnimatePresence>
              </motion.button>

              <AnimatePresence initial={false}>
                {activeTab === tab.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 border border-amber-700 rounded text-gray-600 max-h-[250px] md:max-h-[350px] overflow-y-auto">
                      {tab.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
