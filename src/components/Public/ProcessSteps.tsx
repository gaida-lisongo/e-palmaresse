"use client";

import { motion } from "framer-motion";

type Step = {
  title: string;
  description: string;
};

type ProcessStepsProps = {
  steps: Step[];
};

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <section className="py-6">
      <div className="flex flex-col gap-6">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="relative w-full rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:bg-dark md:p-7"
          >
            {/* STEP NUMBER */}
            <div className="absolute -left-5 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-md">
              {index + 1}
            </div>

            {/* CONTENT */}
            <h3 className="mb-2 text-base font-semibold text-dark dark:text-white md:text-lg">
              {step.title}
            </h3>

            <p className="text-sm leading-relaxed text-dark-4 dark:text-dark-6 md:text-[15px]">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
