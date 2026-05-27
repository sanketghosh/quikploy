import { useEffect, useState, useRef } from "react";
import { API_BASE_URL } from "@/constants";

type DeploymentLogsProps = {
  deploymentId: string | null;
};

export function DeploymentLogs({ deploymentId }: DeploymentLogsProps) {
  const [logs, setLogs] = useState<
    { id: string; message: string; timestamp: string }[]
  >([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!deploymentId) return;

    const source = new EventSource(
      `${API_BASE_URL}/api/v1/deploy/${deploymentId}/logs/stream`,
      {
        withCredentials: true,
      },
    );

    source.onmessage = (event) => {
      try {
        const newLog = JSON.parse(event.data);
        setLogs((prev) => {
          const existing = prev.find((l) => l.id === newLog.id);
          if (existing) return prev;
          return [...prev, newLog];
        });
      } catch (err) {
        console.error("Failed to parse log", err);
      }
    };

    return () => {
      source.close();
      setLogs([]);
    };
  }, [deploymentId]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  if (!deploymentId) return null;

  return (
    <div className="bg-kumo-base border-kumo-ring/50 mt-4 flex h-64 flex-col overflow-hidden rounded-xl border">
      <div className="bg-kumo-ring/10 border-kumo-ring/30 border-b px-4 py-2 text-sm font-semibold">
        Deployment Logs
      </div>
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto bg-black/90 p-4 font-mono text-xs text-zinc-300"
      >
        {logs.length === 0 ? (
          <span className="text-zinc-500">Waiting for logs...</span>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="mb-1">
              <span className="text-kumo-brand mr-2 opacity-60">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
              {log.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
