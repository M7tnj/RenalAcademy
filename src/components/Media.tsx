"use client";

import React, { useState } from "react";
import type { Lecture } from "@/data/videos";
import type { RealImage } from "@/data/realimages";
import { withBase } from "@/lib/base";

export function LectureCard({ lecture }: { lecture: Lecture }) {
  return (
    <div className="vid-card">
      <div className="vid-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${lecture.id}?rel=0`}
          title={lecture.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="vid-meta">
        <b>{lecture.title}</b>
        <span>{lecture.channel} · link verified {lecture.checked}</span>
        <a href={`https://www.youtube.com/watch?v=${lecture.id}`} target="_blank" rel="noreferrer">
          Open on YouTube ↗
        </a>
      </div>
    </div>
  );
}

function stripTags(s: string): string {
  return s
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#039;/g, "'")
    .trim();
}

export function RealFigure({ image, caption }: { image: RealImage; caption?: string }) {
  const [broken, setBroken] = useState(false);
  const artist = stripTags(image.artist || "Unknown author");
  if (broken) {
    return (
      <figure className="real-fig">
        <div className="img-fallback">
          The micrograph could not be embedded right now —{" "}
          <a href={image.page} target="_blank" rel="noreferrer">view it on its source page ↗</a>
          {caption ? <span> ({caption})</span> : null}
        </div>
      </figure>
    );
  }
  return (
    <figure className="real-fig">
      <div className="img-box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBase(image.thumb)}
          alt={caption || image.caption || image.title}
          loading="lazy"
          onError={() => setBroken(true)}
        />
      </div>
      <figcaption>
        <b>{caption || image.caption || image.title}</b>
        <span className="lic">
          Real micrograph: {artist} · {image.license} ·{" "}
          <a href={image.page} target="_blank" rel="noreferrer">source page</a> · link checked {image.checked}
        </span>
      </figcaption>
    </figure>
  );
}
