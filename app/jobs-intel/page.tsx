"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import TerminalWindow from "@/components/TerminalWindow";
import { jobsIntelData } from "@/lib/data";

type SortKey = "name" | "employment" | "medianPay" | "aiExposure";
type SortDir = "asc" | "desc";

export default function JobsIntelPage() {
  const [sectorFilter, setSectorFilter] = useState("all");
  const [educationFilter, setEducationFilter] = useState("all");
  const [aiRange, setAiRange] = useState(9);
  const [sortKey, setSortKey] = useState<SortKey>("medianPay");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const filteredData = useMemo(() => {
    let data = jobsIntelData.sectors.filter(
      (s) => s.aiExposure <= aiRange
    );
    if (sectorFilter !== "all") {
      data = data.filter((s) =>
        s.name.toLowerCase().includes(sectorFilter.toLowerCase())
      );
    }
    data.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return sortDir === "asc"
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });
    return data;
  }, [sectorFilter, aiRange, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const maxEmployment = Math.max(
    ...jobsIntelData.sectors.map((s) => s.employment)
  );
  const maxPay = Math.max(
    ...jobsIntelData.sectors.map((s) => s.medianPay)
  );

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="jobs-intel"
            title="US Job Market Intelligence"
            subtitle="126 occupations from BLS -- filtered to cybersecurity and IT sectors."
          />

          {/* Filter Bar */}
          <TerminalWindow title="filters" className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block font-mono text-xs text-terminal-cyan mb-1">
                  sector:
                </label>
                <select
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 font-mono text-sm text-gray-300
                             focus:border-terminal-green focus:outline-none"
                >
                  <option value="all">All Sectors</option>
                  <option value="security">Security</option>
                  <option value="cloud">Cloud</option>
                  <option value="data">Data</option>
                  <option value="management">Management</option>
                  <option value="compliance">Compliance</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-terminal-cyan mb-1">
                  education_level:
                </label>
                <select
                  value={educationFilter}
                  onChange={(e) => setEducationFilter(e.target.value)}
                  className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 font-mono text-sm text-gray-300
                             focus:border-terminal-green focus:outline-none"
                >
                  <option value="all">All Levels</option>
                  <option value="bachelors">Bachelor&apos;s</option>
                  <option value="masters">Master&apos;s</option>
                  <option value="doctorate">Doctorate</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-terminal-cyan mb-1">
                  ai_exposure (1-{aiRange}):
                </label>
                <input
                  type="range"
                  min={1}
                  max={9}
                  value={aiRange}
                  onChange={(e) => setAiRange(Number(e.target.value))}
                  className="w-full accent-terminal-green"
                />
                <div className="flex justify-between font-mono text-xs text-gray-600">
                  <span>1 (Low)</span>
                  <span>9 (High)</span>
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-terminal-cyan mb-1">
                  outlook:
                </label>
                <select
                  className="w-full bg-terminal-bg border border-terminal-border rounded px-3 py-2 font-mono text-sm text-gray-300
                             focus:border-terminal-green focus:outline-none"
                >
                  <option value="all">All</option>
                  <option value="growing">Growing (&gt;10%)</option>
                  <option value="stable">Stable</option>
                  <option value="declining">Declining</option>
                </select>
              </div>
            </div>
          </TerminalWindow>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Employment by Sector */}
            <TerminalWindow title="employment_by_sector.chart">
              <h3 className="font-mono text-sm text-terminal-green mb-4">
                Employment by Sector
              </h3>
              <div className="space-y-3">
                {filteredData.map((sector) => (
                  <div key={sector.name}>
                    <div className="flex justify-between font-mono text-xs text-gray-400 mb-1">
                      <span className="truncate mr-2">{sector.name}</span>
                      <span>{(sector.employment / 1000).toFixed(0)}K</span>
                    </div>
                    <div className="w-full bg-terminal-bg rounded-full h-2">
                      <div
                        className="bg-terminal-green/70 h-2 rounded-full transition-all duration-500"
                        style={{
                          width: `${(sector.employment / maxEmployment) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TerminalWindow>

            {/* AI Exposure Distribution */}
            <TerminalWindow title="ai_exposure.chart">
              <h3 className="font-mono text-sm text-terminal-green mb-4">
                AI Exposure Distribution
              </h3>
              <div className="flex items-end gap-2 h-48">
                {Array.from({ length: 9 }, (_, i) => {
                  const level = i + 1;
                  const count = jobsIntelData.sectors.filter(
                    (s) => s.aiExposure === level
                  ).length;
                  const maxCount = Math.max(
                    ...Array.from({ length: 9 }, (_, j) =>
                      jobsIntelData.sectors.filter(
                        (s) => s.aiExposure === j + 1
                      ).length
                    )
                  );
                  return (
                    <div
                      key={level}
                      className="flex-1 flex flex-col items-center gap-1"
                    >
                      <span className="font-mono text-xs text-gray-500">
                        {count}
                      </span>
                      <div
                        className="w-full rounded-t transition-all duration-500"
                        style={{
                          height: `${maxCount > 0 ? (count / maxCount) * 100 : 0}%`,
                          backgroundColor:
                            level <= 3
                              ? "#00ff41"
                              : level <= 6
                              ? "#ffb000"
                              : "#ff0040",
                          opacity: 0.7,
                        }}
                      />
                      <span className="font-mono text-xs text-gray-600">
                        {level}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="font-mono text-xs text-gray-600 text-center mt-2">
                AI Exposure Level (1 = Low, 9 = High)
              </div>
            </TerminalWindow>

            {/* Median Pay by Sector */}
            <TerminalWindow title="median_pay.chart">
              <h3 className="font-mono text-sm text-terminal-green mb-4">
                Median Pay by Sector
              </h3>
              <div className="space-y-3">
                {filteredData
                  .sort((a, b) => b.medianPay - a.medianPay)
                  .map((sector) => (
                    <div key={sector.name}>
                      <div className="flex justify-between font-mono text-xs text-gray-400 mb-1">
                        <span className="truncate mr-2">{sector.name}</span>
                        <span>${(sector.medianPay / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="w-full bg-terminal-bg rounded-full h-2">
                        <div
                          className="bg-terminal-cyan/70 h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${(sector.medianPay / maxPay) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </TerminalWindow>

            {/* Pay vs AI Exposure Scatter */}
            <TerminalWindow title="pay_vs_ai.scatter">
              <h3 className="font-mono text-sm text-terminal-green mb-4">
                Pay vs AI Exposure
              </h3>
              <div className="relative h-48 border-l border-b border-terminal-border ml-8 mb-6">
                {/* Y-axis label */}
                <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 font-mono text-xs text-gray-600 whitespace-nowrap">
                  Median Pay
                </div>
                {/* Points */}
                {filteredData.map((sector) => (
                  <div
                    key={sector.name}
                    className="absolute w-3 h-3 rounded-full bg-terminal-green/80 hover:bg-terminal-green hover:w-4 hover:h-4 transition-all cursor-pointer group"
                    style={{
                      left: `${((sector.aiExposure - 1) / 8) * 90 + 5}%`,
                      bottom: `${((sector.medianPay - 80000) / (180000 - 80000)) * 90 + 5}%`,
                    }}
                    title={`${sector.name}: $${(sector.medianPay / 1000).toFixed(0)}K, AI: ${sector.aiExposure}`}
                  >
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block">
                      <div className="bg-terminal-bg-card border border-terminal-border rounded px-2 py-1 font-mono text-xs text-gray-300 whitespace-nowrap">
                        {sector.name}
                        <br />
                        ${(sector.medianPay / 1000).toFixed(0)}K | AI:{" "}
                        {sector.aiExposure}
                      </div>
                    </div>
                  </div>
                ))}
                {/* X-axis label */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-gray-600">
                  AI Exposure Level
                </div>
              </div>
            </TerminalWindow>
          </div>

          {/* Data Table */}
          <TerminalWindow title="data_table.sql" className="mb-8">
            <h3 className="font-mono text-sm text-terminal-green mb-4">
              <span className="text-terminal-cyan">SELECT</span> * <span className="text-terminal-cyan">FROM</span>{" "}
              occupations <span className="text-terminal-cyan">ORDER BY</span>{" "}
              {sortKey} {sortDir.toUpperCase()};
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full font-mono text-sm">
                <thead>
                  <tr className="border-b border-terminal-border">
                    {[
                      { key: "name" as SortKey, label: "Occupation" },
                      { key: "employment" as SortKey, label: "Employment" },
                      { key: "medianPay" as SortKey, label: "Median Pay" },
                      { key: "aiExposure" as SortKey, label: "AI Exposure" },
                    ].map((col) => (
                      <th
                        key={col.key}
                        onClick={() => toggleSort(col.key)}
                        className="text-left py-2 px-3 text-terminal-cyan cursor-pointer hover:text-terminal-green transition-colors text-xs"
                      >
                        {col.label}{" "}
                        {sortKey === col.key && (
                          <span>{sortDir === "asc" ? "^" : "v"}</span>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((sector, i) => (
                    <tr
                      key={sector.name}
                      className={`border-b border-terminal-border/30 hover:bg-terminal-green/5 transition-colors ${
                        i % 2 === 0 ? "bg-terminal-bg/50" : ""
                      }`}
                    >
                      <td className="py-2 px-3 text-gray-300 text-xs">
                        {sector.name}
                      </td>
                      <td className="py-2 px-3 text-gray-400 text-xs">
                        {sector.employment.toLocaleString()}
                      </td>
                      <td className="py-2 px-3 text-terminal-green text-xs">
                        ${sector.medianPay.toLocaleString()}
                      </td>
                      <td className="py-2 px-3 text-xs">
                        <span
                          className={
                            sector.aiExposure <= 3
                              ? "text-terminal-green"
                              : sector.aiExposure <= 6
                              ? "text-terminal-amber"
                              : "text-terminal-red"
                          }
                        >
                          {sector.aiExposure}/9
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 font-mono text-xs text-gray-600">
              {filteredData.length} rows returned | Source: BLS Occupational
              Outlook (mock data)
            </div>
          </TerminalWindow>

          {/* Job Outlook */}
          <TerminalWindow title="outlook_2024_2033.chart">
            <h3 className="font-mono text-sm text-terminal-green mb-4">
              Information Security Analyst -- Job Outlook (2024-2033)
            </h3>
            <div className="flex items-end gap-1 sm:gap-2 h-48">
              {jobsIntelData.outlookData.map((d) => {
                const minJobs = Math.min(
                  ...jobsIntelData.outlookData.map((o) => o.jobs)
                );
                const maxJobs = Math.max(
                  ...jobsIntelData.outlookData.map((o) => o.jobs)
                );
                const height =
                  ((d.jobs - minJobs * 0.9) / (maxJobs - minJobs * 0.9)) *
                  100;
                return (
                  <div
                    key={d.year}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="font-mono text-xs text-gray-500 hidden sm:block">
                      {(d.jobs / 1000).toFixed(0)}K
                    </span>
                    <div
                      className="w-full bg-terminal-green/60 rounded-t hover:bg-terminal-green/90 transition-colors"
                      style={{ height: `${height}%` }}
                    />
                    <span className="font-mono text-xs text-gray-600">
                      {String(d.year).slice(2)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 font-mono text-xs text-terminal-green">
              Projected growth: +33% (Much faster than average)
            </div>
          </TerminalWindow>
        </div>
      </main>
      <Footer />
    </>
  );
}
