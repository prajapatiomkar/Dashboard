import { Link } from "react-router-dom";

type Navigation = {
  path: string;
  label: string;
};
const navigations: Navigation[] = [
  { path: "/", label: "home" },
  { path: "/about", label: "about" },
  { path: "/help", label: "help" },
  { path: "/contact", label: "contact" },
  { path: "/settings", label: "settings" },
];
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <div className="flex flex-col w-xs min-h-screen border-x-2 border-gray-200">
        <div className="text-center bg-gray-200">Logo</div>
        <div className="flex-1 flex flex-col items-center justify-center gap-2 capitalize">
          {navigations.map((navigation) => (
            <Link to={navigation.path} className="hover:underline">
              {navigation.label}
            </Link>
          ))}
        </div>
        <div className="text-center bg-gray-200">Settings</div>
      </div>
      <div className="flex-1 min-h-screen bor">{children}</div>
    </div>
  );
}
