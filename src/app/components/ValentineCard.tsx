import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { FloatingParticles } from "./FloatingParticles";
import { MemoryPhotos } from "./MemoryPhotos";
import { Heart } from "lucide-react";
import vidSrc from "../images/valentine-video.mp4";

export function ValentineCard() {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 relative">
      {/* Floating particles animation */}
      <AnimatePresence>{isRevealed && <FloatingParticles />}</AnimatePresence>

      {/* Memory photos - always visible, animated on reveal */}
      <MemoryPhotos isRevealed={isRevealed} />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <AnimatePresence mode="wait">
          {!isRevealed ? (
            // Initial state - cute illustration and button
            <motion.div
              key="initial"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-8"
            >
              {/* Glass card with illustration */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative w-full aspect-square rounded-[40px] overflow-hidden"
                style={{
                  background: "rgba(255, 255, 255, 0.25)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  border: "1px solid rgba(255, 255, 255, 0.5)",
                  boxShadow:
                    "0 8px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
                }}
              >
                <video
                  src={vidSrc}
                  controls
                  autoPlay
                  muted
                  loop
                  className="h-full"
                >
                  Your browser does not support the video tag.
                </video>

                {/* Overlay gradient for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-200/40 to-transparent" />
              </motion.div>

              {/* Glass button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReveal}
                className="relative px-12 py-5 rounded-[28px] flex items-center gap-3"
                style={{
                  background: "rgba(255, 255, 255, 0.35)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  border: "1px solid rgba(255, 255, 255, 0.6)",
                  boxShadow:
                    "0 8px 24px rgba(255, 105, 180, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.7)",
                }}
              >
                <Heart className="w-6 h-6 text-pink-600 fill-pink-500" />
                <span
                  className="text-xl font-semibold text-pink-700"
                  style={{
                    letterSpacing: "-0.02em",
                  }}
                >
                  KLIK INI YA CANTIKK 💕
                </span>
              </motion.button>
            </motion.div>
          ) : (
            // Revealed state - love letter
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="flex flex-col items-center gap-6"
            >
              {/* Love letter glass card */}
              <motion.div
                initial={{ rotateY: -90 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative w-full rounded-[40px] p-8"
                style={{
                  background: "rgba(255, 255, 255, 0.3)",
                  backdropFilter: "blur(30px) saturate(180%)",
                  WebkitBackdropFilter: "blur(30px) saturate(180%)",
                  border: "1.5px solid rgba(255, 255, 255, 0.6)",

                  transformStyle: "preserve-3d",
                }}
              >
                {/* Shine effect */}
                <div
                  className="absolute inset-0 rounded-[40px] opacity-40 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, transparent 50%)",
                  }}
                />

                <div className="relative z-10">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-4xl text-center mb-6"
                  >
                    💌
                  </motion.h1>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="text-2xl font-semibold text-pink-700 text-center mb-4"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    Untuk <br />
                    Eva Agnesia Tampubolon ✨
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="text-base leading-relaxed text-pink-800/90 mb-6"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    Selamat Hari Valentine Evaaa
                    <br />Maaf yaaa kalau risih karna gw
                    keseringan bilang lu cantik, yaaa lagian emang iyaa sih
                    wkwkwk, susah ngeles. Semoga lu setelah liat ini
                    senyum-senyum sendiri ya ato ga minimal salting kek wkwkwk
                    <br /> <br /> Semoga makin sayang sama gw dan sayang terus
                    yaa jangan stop oke? dan harus selalu inget klo ada gw jadi klo butuh
                    apa-apa atau gimana ya suruh gua ajaa selagi bisa, karna emg gw seneng banget di repotin sama
                    lu hahaha
                    <br /> <br />
                    Makasih juga karena dari awal sampe sekarang makin deket dan
                    saling ngerti satu sama lain dan maaf kalau sifat gw kadang
                    masih kyk bocil, dan juga gw tau lu orgnya ga
                    menye-menye dan gw malah kebalikannya hehe, tapi gapapaa biar
                    saling melengkapi aja, ntar juga kebiasa kokk ini biar ga
                    menye manja dan sebagainya, maklumin yaaa..
                    <br /> <br />
                    Udah sih itu ajalah jangan panjang-panjang nanti eva cantik
                    makin salting klo gw lanjut ngetik lagi wkwkkw.. #izin
                    #prinsip
                    <br /> <br />
                    Ini gw ada notes keren buat lu sama ada ayat juga wwkwk
                    <br /> <br />
                    "Tuhan tidak menjodohkan, tapi Dia mempertemukan → Tuhan
                    mempertemukan kita dengan orang-orang yang dari Tuhan, tapi
                    untuk memutuskan pasangan hidup kita adalah keputusan kita
                    sendiri. (Kejadian 2:23)"
                    <br /> <br />
                    "Ketika justru kita sangat menginginkan, tapi kita serahkan
                    ke Tuhan, kalua dia memang kehendak Tuhan dia tidak akan
                    hilang"
                    <br /> <br />
                    Tuhan memberkati lu dan semua orang yang lu sayang yaa
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="text-base leading-relaxed text-pink-800/90 mb-6"
                    style={{ letterSpacing: "-0.01em" }}
                  ></motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                    className="text-lg font-semibold text-pink-700 text-center"
                    style={{ letterSpacing: "-0.02em" }}
                  ></motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    className="text-base text-pink-700/80 text-center mt-4"
                    style={{ letterSpacing: "-0.01em" }}
                  ></motion.p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
