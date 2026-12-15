import { useRouterState } from "@tanstack/react-router";
import logoClean from "@/assets/actes-logo-clean.png";
import { CatalogAssistant } from "@/components/catalogs/CatalogAssistant";

// Spinning ACTES circle on every screen; opens the in-app catalog assistant as a small window.
export function AssistantBubble() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const lift = path.startsWith("/acts") ? "bottom-20" : "bottom-4";
  return (
    <CatalogAssistant
      side="right"
      launcher={(open) => (
        <button
          type="button"
          aria-label="المساعد الذكي"
          onClick={open}
          className={`fixed ${lift} right-4 z-40 flex h-16 w-16 items-center justify-center rounded-full p-[3px] shadow-2xl transition-transform hover:scale-105`}
        >
          <span className="actes-orb-ring absolute inset-0 rounded-full" aria-hidden="true" />
          <span className="actes-orb-shine relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-background">
            <img src={logoClean} alt="" className="actes-orb-logo w-[68%] object-contain" />
          </span>
        </button>
      )}
    />
  );
}
