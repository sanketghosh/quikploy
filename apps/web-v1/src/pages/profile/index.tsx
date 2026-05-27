import { useSessionStore } from "@/hooks/use-session-store";

export default function Profile() {
  const { user_data } = useSessionStore();

  return (
    <div>
      <p className="text-kumo-inactive text-lg">{user_data?.email}</p>
      <p className="text-xl font-medium">{user_data?.name}</p>
    </div>
  );
}
