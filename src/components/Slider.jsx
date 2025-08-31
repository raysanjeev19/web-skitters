// Next.js me client component ke liye zaruri hai

import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function FeaturesSlider() {
  return (
    <section className="px-6 mt-20 flex justify-center">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="features-swiper rounded-3xl shadow-2xl bg-white"
        style={{ width: "1400px", height: "650px" }}
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between h-full p-10"
          >
            <div className="max-w-lg text-center md:text-left">
              <h2 className="text-4xl font-bold text-gray-900">
                Organize everything in your life
              </h2>
              <p className="text-xl text-gray-500 mt-3 leading-relaxed">
                Whether it’s work projects, personal tasks, or study plans,
                motion helps you organize and confidently tackle everything in
                your life.
              </p>
            </div>
            <div
              className="flex-shrink-0 overflow-hidden"
              style={{
                width: "650px",
                height: "500px",
                borderTopRightRadius: "30px",
                borderBottomRightRadius: "32px",
                backgroundColor: "#fff",
              }}
            >
              <motion.video
                autoPlay
                loop
                muted
                playsInline
                src="/home/card1.mp4"
                className="w-full h-full object-cover block"
                style={{
                  borderTopRightRadius: "30px",
                  borderBottomRightRadius: "32px",
                }}
              />
            </div>
          </motion.div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between h-full p-10"
          >
            <div
              className="overflow-hidden"
              style={{
                width: "950px",
                height: "500px",
                borderTopLeftRadius: "30px",
                borderBottomLeftRadius: "30px",
                backgroundColor: "#fff",
              }}
            >
              <motion.video
                autoPlay
                loop
                muted
                playsInline
                src="/home/card2.mp4"
                className="w-full h-full object-cover block"
                style={{
                  borderTopLeftRadius: "30px",
                  borderBottomLeftRadius: "30px",
                }}
              />
            </div>
            <div className="max-w-lg md:w-1/2 text-center md:text-left pl-10">
              <h2 className="text-4xl font-bold text-gray-900">
                Easily plan your schedule
              </h2>
              <p className="text-lg text-gray-500 mt-4 leading-relaxed">
                Different calendar views like{" "}
                <span className="font-semibold">monthly</span>,{" "}
                <span className="font-semibold">weekly</span>,{" "}
                <span className="font-semibold">daily</span>, and{" "}
                <span className="font-semibold">agenda</span> offer diverse
                choices for planning your time more efficiently.
              </p>
            </div>
          </motion.div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between h-full p-10"
          >
            <div className="max-w-lg text-center md:text-left">
              <h2 className="text-4xl font-bold text-gray-900">
                Track time and stay focused
              </h2>
              <p className="text-xl text-gray-500 mt-3 leading-relaxed">
                Adopt the popular "Pomodoro Technique"—break tasks into
                25-minute intervals to stay focused and achieve a productive
                flow.
              </p>
            </div>
            <div
              className="flex-shrink-0 overflow-hidden"
              style={{
                width: "650px",
                height: "500px",
                borderTopRightRadius: "30px",
                borderBottomRightRadius: "32px",
                backgroundColor: "#fff",
              }}
            >
              <motion.video
                autoPlay
                loop
                muted
                playsInline
                src="/home/card3.mp4"
                className="w-full h-full object-cover block"
                style={{
                  borderTopRightRadius: "30px",
                  borderBottomRightRadius: "32px",
                }}
              />
            </div>
          </motion.div>
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between h-full p-10"
          >
            <div
              className="overflow-hidden"
              style={{
                width: "950px",
                height: "500px",
                borderTopLeftRadius: "30px",
                borderBottomLeftRadius: "30px",
                backgroundColor: "#fff",
              }}
            >
              <motion.video
                autoPlay
                loop
                muted
                playsInline
                src="/home/card4.mp4"
                className="w-full h-full object-cover block"
                style={{
                  borderTopLeftRadius: "30px",
                  borderBottomLeftRadius: "30px",
                }}
              />
            </div>
            <div className="max-w-lg md:w-1/2 text-center md:text-left pl-10">
              <h2 className="text-4xl font-bold text-gray-900">
                Develop and maintain good habits
              </h2>
              <p className="text-xl text-gray-500 mt-3 leading-relaxed">
                A rich habit library, flexible tracking options, and thoughtful
                data review help you build good habits effortlessly and lead a
                fulfilling life.
              </p>
            </div>
          </motion.div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
