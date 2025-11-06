import { Link, Outlet } from "react-router-dom";

type Navigation = {
  path: string;
  label: string;
};
const navigations: Navigation[] = [
  { path: "/", label: "home" },
  { path: "/about", label: "about" },
  { path: "/help", label: "help" },
  { path: "/contact", label: "contact" },
];
export default function DashboardLayout() {
  return (
    <div className="flex">
      <div className="flex flex-col w-xs min-h-screen border-x-2 border-gray-200">
        <Link to="/" className="text-center bg-gray-200">
          Logo
        </Link>
        <div className="flex-1 flex flex-col items-center justify-center gap-2 capitalize">
          {navigations.map((navigation) => (
            <Link to={navigation.path} className="hover:underline">
              {navigation.label}
            </Link>
          ))}
        </div>
        <Link to="/settings" className="text-center bg-gray-200">
          Settings
        </Link>
      </div>
      <div className="flex-1 min-h-screen flex justify-center items-center">
        <Outlet />
      </div>
    </div>
  );
}
