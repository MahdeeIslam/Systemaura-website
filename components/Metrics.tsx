"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
const id = process.env.NEXT_PUBLIC_GA_ID;
const key = "analytics-consent";
function consent() {
  try {
    return localStorage.getItem(key) === "yes";
  } catch {
    return false;
  }
}
type AnalyticsWindow = Window & { dataLayer?: unknown[] };
function tag(...args: unknown[]) {
  // Google tag consumes Arguments objects, not arrays.
  if (args.length) {
    // eslint-disable-next-line prefer-rest-params
    (window as AnalyticsWindow).dataLayer?.push(arguments);
  }
}
function event(name: string, params: Record<string, unknown> = {}) {
  if (!consent() || !id) return;
  const queue = (window as AnalyticsWindow).dataLayer;
  if (!queue) return;
  tag("event", name, {
    ...params,
    page_location: location.origin + location.pathname,
    page_referrer: "",
    page_title: document.title,
  });
}
function report({ name, value }: { name: string; value: number }) {
  if (["LCP", "CLS", "INP"].includes(name))
    event("web_vital", { metric: name, value });
}
export function Metrics() {
  const path = usePathname();
  useReportWebVitals(report);
  useEffect(() => {
    if (!id || !/^G-[A-Z0-9]+$/.test(id) || !consent()) return;
    const w = window as AnalyticsWindow;
    if (!w.dataLayer) {
      w.dataLayer = [];
      tag("js", new Date());
      tag("config", id, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: location.origin + path,
        page_referrer: "",
      });
      const script = document.createElement("script");
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      script.async = true;
      document.head.append(script);
    }
    event("page_view");
    function click(e: MouseEvent) {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (!a) return;
      if (a.dataset.demoLaunch)
        event("live_demo_launch", { demo_id: a.dataset.demoLaunch });
      else if (a.hasAttribute("data-demo-entry")) event("live_demo_cta_click");
      else if (a.protocol === "tel:") event("phone_click");
      else if (a.protocol === "mailto:") event("email_click");
      else if (a.pathname === "/contact")
        event(
          path.startsWith("/services/")
            ? "service_enquiry_click"
            : "audit_click",
        );
      else if (a.hash === "#how-it-works") event("workflow_click");
    }
    function change(e: Event) {
      if (
        e.target instanceof Element &&
        e.target.matches("#roi-calculator input")
      )
        event("calculator_change");
    }
    function success() {
      event("generate_lead", { method: "operational_audit" });
    }
    document.addEventListener("click", click);
    document.addEventListener("change", change);
    window.addEventListener("audit-confirmed", success);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("change", change);
      window.removeEventListener("audit-confirmed", success);
    };
  }, [path]);
  return null;
}
export function Consent() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(consent()), []);
  if (!id) return null;
  return (
    <button
      className="mt-5 font-semibold text-blue underline"
      onClick={() => {
        localStorage.setItem(key, enabled ? "no" : "yes");
        location.reload();
      }}
    >
      {enabled ? "Turn off Google Analytics" : "Allow Google Analytics"}
    </button>
  );
}
