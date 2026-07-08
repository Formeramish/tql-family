"use client";

import { motion } from "framer-motion";
import { companies } from "@/data/companies";

export function EcosystemGraphic() {
  return (
    <div className="relative w-full aspect-square max-w-lg mx-auto" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <defs>
          <linearGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4A437" />
            <stop offset="100%" stopColor="#0B1F36" />
          </linearGradient>
        </defs>

        {companies.map((company, i) => {
          const angle = (i * 90 - 45) * (Math.PI / 180);
          const x = 200 + Math.cos(angle) * 130;
          const y = 200 + Math.sin(angle) * 130;
          return (
            <g key={company.id}>
              <motion.line
                x1="200" y1="200" x2={x} y2={y}
                stroke={company.accentColor}
                strokeWidth="1.5"
                strokeOpacity="0.4"
                className="ecosystem-line"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              />
              <motion.circle
                cx={x} cy={y} r="40"
                fill={company.accentColor}
                fillOpacity="0.15"
                stroke={company.accentColor}
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
              />
              <text
                x={x} y={y - 5}
                textAnchor="middle"
                fill="white"
                fontSize="9"
                fontWeight="600"
              >
                {company.shortName}
              </text>
              {company.status === "coming-soon" && (
                <text x={x} y={y + 10} textAnchor="middle" fill={company.accentColor} fontSize="7">
                  Soon
                </text>
              )}
            </g>
          );
        })}

        <motion.circle
          cx="200" cy="200" r="50"
          fill="url(#centerGrad)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        />
        <text x="200" y="196" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">TQL</text>
        <text x="200" y="212" textAnchor="middle" fill="#D4A437" fontSize="9" fontWeight="500">FAMILY</text>
      </svg>
    </div>
  );
}