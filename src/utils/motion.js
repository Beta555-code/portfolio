export const textVariant = (delay) => {
  return {
    hidden: {
      y: 10,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "tween",
        duration: .32,
        delay: Math.min(delay || 0, .12),
      },
    },
  };
};

export const fadeIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? 12 : direction === "right" ? -12 : 0,
      y: direction === "up" ? 12 : direction === "down" ? -12 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type,
        delay: Math.min(delay || 0, .12),
        duration: Math.min(duration, .4),
        ease: "easeOut",
      },
    },
  };
};

export const slideIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? "-4%" : direction === "right" ? "4%" : 0,
      y: direction === "up" ? "4%" : direction === "down" ? "4%" : 0,
    },
    show: {
      x: 0,
      y: 0,
      transition: {
        type: type,
        delay: Math.min(delay || 0, .12),
        duration: Math.min(duration, .4),
        ease: "easeOut",
      },
    },
  };
};

export const staggerContainer = (staggerChildren, delayChildren) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: staggerChildren,
        delayChildren: delayChildren || 0,
      },
    },
  };
};
