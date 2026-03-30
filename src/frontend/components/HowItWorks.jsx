/**
 * File: HowItWorks.jsx
 * Purpose: Collapsible educational panel explaining how the hallucination
 *          visualizer works, including GPT-2 basics, token probabilities,
 *          and confidence thresholds.
 */

import { useState } from "react";

export default function HowItWorks() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-6 rounded-lg border border-gray-200 bg-white">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm
                   font-medium text-gray-700 hover:bg-gray-50 transition"
      >
        <span className="flex items-center gap-2">
          <span className="text-blue-500 text-base leading-none">i</span>
          How does this work?
        </span>
        <span
          className={`text-gray-400 transition-transform duration-200
                      ${isOpen ? "rotate-180" : ""}`}
        >
          &#9662;
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-gray-100 px-4 py-4 space-y-4 text-sm
                        text-gray-600 leading-relaxed">
          <section>
            <h4 className="font-medium text-gray-800 mb-1">
              What is GPT-2?
            </h4>
            <p>
              GPT-2 is an open-source language model created by OpenAI. Given
              some text, it predicts what word (or "token") comes next. It does
              this by assigning a probability to every possible next token, then
              picking one. This tool lets you see those probabilities directly.
            </p>
          </section>

          <section>
            <h4 className="font-medium text-gray-800 mb-1">
              What are token probabilities?
            </h4>
            <p>
              Every time the model generates a token, it produces a probability
              distribution over its entire vocabulary. A token with 90%
              probability means the model was very "sure" about that choice. A
              token with 5% means it was essentially guessing between many
              options.
            </p>
          </section>

          <section>
            <h4 className="font-medium text-gray-800 mb-1">
              The color coding
            </h4>
            <div className="flex flex-col gap-1.5 mt-1">
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded bg-green-200 shrink-0" />
                <span>
                  <strong className="text-gray-700">High confidence (&gt;60%)</strong> --
                  the model strongly preferred this token
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded bg-yellow-200 shrink-0" />
                <span>
                  <strong className="text-gray-700">Medium confidence (30-60%)</strong> --
                  the model saw a few reasonable options
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded bg-red-200 shrink-0" />
                <span>
                  <strong className="text-gray-700">Low confidence (&lt;30%)</strong> --
                  the model was uncertain and may have picked almost at random
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-md bg-blue-50 border border-blue-100 px-3 py-2.5">
            <h4 className="font-medium text-blue-800 mb-1">
              The key insight
            </h4>
            <p className="text-blue-700">
              High confidence does not mean the output is correct. Language
              models can be very "sure" about completely wrong answers -- that is
              what makes hallucinations dangerous. A model might generate "The
              capital of Australia is Sydney" with 80% confidence, even though
              the answer is Canberra.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
