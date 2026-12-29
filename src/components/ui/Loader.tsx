import { Orbit } from "../layout/Logo";
export function Loader({ label }: { label: string }) {
  return (
    <div className="grid min-h-[50svh] place-items-center" role="status">
      <div className="text-center"><Orbit spinning className="mx-auto size-20" /><p className="mt-5 font-medium text-soft">{label}</p></div>
    </div>
  );
}
