"use client";

import React, { useRef, useState } from "react";
import Form from "react-bootstrap/Form";

export default function PriceRange() {
  const [minValue, setMinValue] = useState(12000);
  const [maxValue, setMaxValue] = useState(25000);
  const min = 1000;
  const max = 50000;

  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<"min" | "max" | null>(null);

  const getPercentage = (value: number) => ((value - min) / (max - min)) * 100;

  const handleMouseMove = (e: MouseEvent) => {
    if (!trackRef.current || !dragging) return;

    const rect = trackRef.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const percentage = Math.min(Math.max(offsetX / rect.width, 0), 1);
    const value = Math.round(min + percentage * (max - min));

    if (dragging === "min" && value < maxValue - 1000) {
      setMinValue(value);
    } else if (dragging === "max" && value > minValue + 1000) {
      setMaxValue(value);
    }
  };

  const handleMouseUp = () => setDragging(null);

  React.useEffect(() => {
    if (dragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    } else {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging]);

  return (
    <div className="modal-filter-range">
      <h6 style={{ marginBottom: "20px" }}>Price range</h6>
      <div
        ref={trackRef}
        style={{
          position: "relative",
          height: "8px",
          background: "#ccc",
          borderRadius: "4px",
        }}
      >
        {/* Active Range */}
        <div
          style={{
            position: "absolute",
            height: "8px",
            background: "#652669",
            borderRadius: "4px",
            left: `${getPercentage(minValue)}%`,
            width: `${getPercentage(maxValue) - getPercentage(minValue)}%`,
          }}
        />
        {/* Min Handle */}
        <div
          onMouseDown={() => setDragging("min")}
          style={{
            position: "absolute",
            top: "-6px",
            left: `calc(${getPercentage(minValue)}% - 10px)`,
            width: "20px",
            height: "20px",
            background: "#fff",
            border: "2px solid #652669",
            borderRadius: "50%",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
        />
        {/* Max Handle */}
        <div
          onMouseDown={() => setDragging("max")}
          style={{
            position: "absolute",
            top: "-6px",
            left: `calc(${getPercentage(maxValue)}% - 10px)`,
            width: "20px",
            height: "20px",
            background: "#fff",
            border: "2px solid #652669",
            borderRadius: "50%",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
        />
      </div>

      {/* Labels */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <div>
          <small>Minimum</small>
          <div className="text-bottom-filter">₦{minValue}</div>
        </div>
        <div>
          <small>Maximum</small>
          <div className="text-bottom-filter">₦{maxValue}</div>
        </div>
      </div>
    </div>
  );
}
