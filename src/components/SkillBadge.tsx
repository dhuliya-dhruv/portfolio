"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { techColor, techIcon } from "@/lib/data";

export default function SkillBadge({
  name,
  index = 0,
}: {
  name: string;
  index?: number;
}) {
  const color = techColor(name);
  const slug = techIcon(name);
  const [iconFailed, setIconFailed] = useState(false);
  const showIcon = slug && !iconFailed;

  return (
    <motion.span
      className="skill-badge"
      style={{ "--c": color } as React.CSSProperties}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: 0.04 * index }}
    >
      {showIcon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`}
          alt=""
          width={15}
          height={15}
          loading="lazy"
          onError={() => setIconFailed(true)}
          className="h-[15px] w-[15px]"
        />
      ) : (
        <span className="dot" />
      )}
      {name}
    </motion.span>
  );
}
