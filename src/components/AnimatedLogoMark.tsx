import { motion } from 'motion/react';

interface AnimatedLogoMarkProps {
  className?: string;
}

/**
 * Animated VillageVet India emblem:
 * 1. Left golden V (#F5B81A) and right terracotta V (#B55317) slide together smoothly.
 * 2. Cow, rooster (with golden comb), and goat silhouettes fade upward into the crest.
 */
export function AnimatedLogoMark({ className = 'h-28 w-auto' }: AnimatedLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="VillageVet India animated emblem featuring golden and terracotta V monogram with cow, rooster, and goat crest"
      className={className}
    >
      {/* Cow, Rooster, and Goat Silhouettes (Upward Fade-In after V Unfold) */}
      <motion.g
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.55,
          delay: 0.42,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Cow Silhouette (Left) */}
        <path
          d="M36 74C46 57 54 46 61 39C52 38 43 32 41 25C49 23 56 26 62 30C62 21 65 13 70 9C71 17 72 22 76 26C82 24 88 24 94 27C97 21 97 15 95 10C102 15 104 24 102 33C108 42 114 48 119 53C121 57 119 64 112 66C104 68 97 65 92 61C88 66 84 71 82 74H36Z"
          fill="#FDFBF7"
          stroke="#421704"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="88" cy="40" r="3" fill="#421704" />
        <circle cx="109" cy="56" r="2" fill="#421704" />

        {/* Goat Silhouette (Right) */}
        <path
          d="M128 74C135 55 142 39 149 29C143 22 135 16 125 14C138 11 151 15 160 23C156 17 150 12 142 9C156 10 167 17 174 28C183 36 190 45 196 55C198 60 194 66 187 67C183 68 179 67 175 65C175 72 173 77 169 80C168 74 167 70 165 66C161 70 158 72 155 74H128Z"
          fill="#FDFBF7"
          stroke="#421704"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="174" cy="44" r="3" fill="#421704" />

        {/* Rooster Silhouette (Center) */}
        <path
          d="M111 45C108 40 112 34 117 36C119 31 126 31 128 37C133 36 137 41 134 47"
          fill="#F5B81A"
          stroke="#421704"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M91 90C102 79 111 66 115 53C117 47 123 43 129 45C135 47 137 52 136 58L144 61L136 65C134 73 126 85 113 103L91 90Z"
          fill="#FDFBF7"
          stroke="#421704"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M136 65C139 69 138 75 133 76C129 76 127 72 129 67"
          fill="#F5B81A"
          stroke="#421704"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="128" cy="54" r="2.8" fill="#421704" />
      </motion.g>

      {/* Left Golden V (#F5B81A) sliding smoothly from left */}
      <motion.g
        initial={{ x: -28, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 0.58,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <path
          d="M28 74H78L104 128L76 140L28 74Z"
          fill="#F5B81A"
          stroke="#421704"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M78 74L104 128L114 109L95 74H78Z"
          fill="#E09F0D"
          stroke="#421704"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Right Terracotta V (#B55317) sliding smoothly from right */}
      <motion.g
        initial={{ x: 28, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 0.58,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <path
          d="M114 109L132 74L153 114L174 74H198L161 140H134L114 109Z"
          fill="#B55317"
          stroke="#421704"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <path
          d="M132 74L153 114L162 98L146 74H132Z"
          fill="#943F0E"
          stroke="#421704"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}
