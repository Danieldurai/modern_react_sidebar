import "./App.css";
import {
  ChevronsRight,
  FolderOpen,
  Home,
  LayoutDashboard,
  ScrollText,
  Settings,
  ChartNoAxesCombinedIcon,
  LogOut,
} from "lucide-react";
import clsx from "clsx";
import { useState } from "react";

function App() {
  const [isExpanded, setExpanded] = useState(false);
  const navLinks = [
    {
      text: "Home",
      icon: Home,
      link: "/",
    },
    {
      text: "Dashboard",
      icon: LayoutDashboard,
      link: "/dashboard",
    },
    {
      text: "Projects",
      icon: FolderOpen,
      link: "/projects",
    },
    {
      text: "Reports",
      icon: ScrollText,
      link: "/reports",
    },
    {
      text: "Analytics",
      icon: ChartNoAxesCombinedIcon,
      link: "/analytics",
    },
    {
      text: "Settings",
      icon: Settings,
      link: "/settings",
    },
  ];
  return (
    <div className="App">
      <div className={clsx("sidebar-container", { expanded: isExpanded })}>
        <div className="sidebar-header">
          <div className="header-icon-container">
            <div className="header-icon">
              <h4>RF</h4>
            </div>
          </div>
          <h2
            className={clsx("header-text", "shrink-text", {
              "hide-text": !isExpanded,
            })}
          >
            Rajan Finance
          </h2>
          <div
            className="expander"
            onClick={() => setExpanded((prev) => !prev)}
          >
            <ChevronsRight
              className={clsx("expander-icon", { rotate: isExpanded })}
            />
          </div>
        </div>
        <div className="sidebar-body">
          {navLinks.map((navLink) => {
            const Icon = navLink.icon;
            return (
              <div className="sidebar-link" key={navLink.link}>
                <Icon strokeWidth={1.5} className="link-icon" />
                <span
                  className={clsx("link-text", { "hide-text": !isExpanded })}
                >
                  {navLink.text}
                </span>
              </div>
            );
          })}
        </div>
        <div className="sidebar-footer sidebar-link">
          <LogOut strokeWidth={1.5} className="link-icon" />
          <span className={clsx("link-text", { "hide-text": !isExpanded })}>
            Log out
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;
