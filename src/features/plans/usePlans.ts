import { useEffect, useState } from "react";
import type { Plan } from "../../app/types";

export function usePlans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    fetch(`${import.meta.env.VITE_API_URL}/plans`, { signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }
        return response.json();
      })
      .then((data: Plan[]) => {
        if (!signal.aborted) {
          setPlans(data);
        }
      })
      .catch(() => {
        if (!signal.aborted) {
          setError("No se han podido cargar los planes.");
        }
      })
      .finally(() => {
        if (!signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return { plans, loading, error };
}
