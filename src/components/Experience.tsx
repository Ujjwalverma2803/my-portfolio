"use client";
import React from "react";

export default function Experience() {
  const experiences = [
    {
      role: "Product Engineer",
      company: "Xenford Inc, Hyderabad",
      period: "Jul 2025 – Present",
      type: "Full-Time",
      bullets: [
        "Built FastAPI and Flask REST microservices on PostgreSQL and Firestore, using connection pooling, indexing, and TTL/SHA-256 caching to reduce redundant reads by 55% and keep p95 latency under 85 ms.",
        "Implemented three-tier role-based access control and authentication with Firebase Auth, App Check, JWT, bcrypt, and reCAPTCHA v3 across 30+ protected endpoints.",
        "Developed Razorpay payment workflows with HMAC signature verification, quota enforcement, and PostgreSQL row-locking transactions for wallet and referral attribution.",
        "Built Gemini-powered LLM and OCR pipelines with Google Search Grounding for document processing, adaptive assessments, and deal discovery, using structured prompts and deterministic output validation.",
        "Developed timezone-aware Cloud Scheduler and Firebase Cloud Messaging pipelines that process 5,000+ alerts, with escalation workflows, daily digests, and delivery-failure logging.",
        "Containerized services with Docker, Gunicorn, and Uvicorn; deployed to Google Cloud Run and Cloud Functions with deployment downtime under one minute.",
      ],
      tags: ["FastAPI", "Flask", "PostgreSQL", "Firestore", "Gemini", "Razorpay", "GCP", "Docker"],
    },
    {
      role: "Software Engineer Intern",
      company: "Xenford Inc, Remote",
      period: "Jan 2025 – Jun 2025",
      type: "Internship",
      bullets: [
        "Built three Flask microservices on Google Cloud for multi-tenant scheduling, exposing REST APIs for organizations, branches, departments, and providers to support 1,000+ users.",
        "Implemented a PostgreSQL and Firestore data layer with Firestore transactions and atomic batch writes to prevent double-bookings and enforce slot capacities.",
        "Developed timezone-aware sweep-line conflict detection and dynamic slot generation with calendar overrides and travel buffers; added Firebase Cloud Messaging notifications delivering 2,000+ alerts.",
      ],
      tags: ["Flask", "REST APIs", "PostgreSQL", "Firestore", "Google Cloud", "Firebase Cloud Messaging"],
    },
  ];

  return (
    <section id="experience" className="relative py-20 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-16">
          Experience
        </h2>

        <div className="relative border-l-2 border-purple-600/40 ml-4">
          {experiences.map((exp, idx) => (
            <div key={idx} className="mb-12 ml-8 relative">
              {/* Timeline dot */}
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-purple-600 border-2 border-black" />

              {/* Card */}
              <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-6 hover:border-purple-600/40 transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-purple-400">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-2 md:mt-0">
                    <span className="text-xs bg-purple-900/50 text-purple-300 px-2 py-1 rounded-full">
                      {exp.type}
                    </span>
                    <span className="text-xs text-gray-400">{exp.period}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 mb-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-sm text-gray-300 flex items-start gap-2"
                    >
                      <span className="text-purple-500 mt-1">▸</span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
