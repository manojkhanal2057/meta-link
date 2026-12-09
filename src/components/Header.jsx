
import { useEffect, useRef, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  ArrowRight,
  ChevronDown,
  Headphones,
  MapPin,
  Menu,
  Search,
  X,
} from "lucide-react";

import Brand from "./Brand";
import MegaMenu from "./MegaMenu";
import { megaNavigation } from "../data/navigation";

export default function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const headerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const activeItem = megaNavigation.find(
    (item) => item.id === activeMenu
  );

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
    setSearchOpen(false);
  };

  // Close menus after route changes
  useEffect(() => {
    closeMenus();
  }, [location.pathname, location.search, location.hash]);

  // Keyboard and outside click support
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    const onOutsideClick = (event) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        closeMenus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutsideClick);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener(
        "pointerdown",
        onOutsideClick
      );
    };
  }, []);

  const toggleMenu = (id) => {
    setSearchOpen(false);
    setActiveMenu((current) =>
      current === id ? null : id
    );
  };

  const openMenu = (id) => {
    setSearchOpen(false);
    setActiveMenu(id);
  };

  // Frontend section search (not a full text search engine)
  const submitSearch = (event) => {
    event.preventDefault();

    const query = searchText.trim().toLowerCase();
    if (!query) return;

    let target = "/contact";

    if (
      query.includes("plan") ||
      query.includes("price") ||
      query.includes("package") ||
      query.includes("internet")
    ) {
      target = "/plans";
    } else if (
      query.includes("business") ||
      query.includes("enterprise") ||
      query.includes("office")
    ) {
      target = "/business";
    } else if (
      query.includes("support") ||
      query.includes("help") ||
      query.includes("problem")
    ) {
      target = "/support";
    } else if (
      query.includes("wifi") ||
      query.includes("wi-fi") ||
      query.includes("router")
    ) {
      target = "/services/smart-wifi";
    } else if (
      query.includes("news")
    ) {
      target = "/news";
    } else if (
      query.includes("blog")
    ) {
      target = "/blogs";
    } else if (
      query.includes("offer")
    ) {
      target = "/offers";
    } else if (
      query.includes("career") ||
      query.includes("job")
    ) {
      target = "/careers";
    } else if (
      query.includes("coverage") ||
      query.includes("area")
    ) {
      target = "/coverage";
    } else if (
      query.includes("about") ||
      query.includes("company")
    ) {
      target = "/about";
    } else if (
      query.includes("billing") ||
      query.includes("payment")
    ) {
      target = "/contact?plan=Billing%20Inquiry";
    } else if (
      query.includes("account") ||
      query.includes("login")
    ) {
      target = "/contact?plan=Customer%20Account";
    }

    closeMenus();
    setSearchText("");
    navigate(target);
  };

  const desktopMenuButton = (item) => (
    <button
      key={item.id}
      type="button"
      aria-expanded={activeMenu === item.id}
      aria-controls={`mega-${item.id}`}
      onMouseEnter={() => openMenu(item.id)}
      onFocus={() => openMenu(item.id)}
      onClick={() => toggleMenu(item.id)}
      className={`
        group inline-flex items-center gap-1.5
        whitespace-nowrap rounded-xl
        px-3 py-3 text-[13px] font-bold
        transition-all duration-200
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-white
        ${
          activeMenu === item.id
            ? "bg-white/20 text-white"
            : "text-white/95 hover:bg-white/15"
        }
      `}
    >
      {item.label}

      <ChevronDown
        size={14}
        className={`
          transition-transform duration-200
          ${
            activeMenu === item.id
              ? "rotate-180"
              : "group-hover:translate-y-0.5"
          }
        `}
      />
    </button>
  );

  return (
    <header
      ref={headerRef}
      className="
        sticky top-0 z-50
        bg-white
        shadow-[0_4px_25px_rgba(5,45,85,.08)]
      "
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* TOP INFORMATION BAR */}
      <div className="hidden bg-[#052d52] text-white sm:block">
        <div
          className="
            container-page flex min-h-9
            items-center justify-between gap-4
            text-[11px] font-semibold
          "
        >
          <span className="inline-flex items-center gap-2 text-white/80">
            <MapPin size={13} />
            Connecting Sudurpashchim, Nepal
          </span>

          <div className="flex items-center gap-5">
            <Link
              to="/contact"
              className="transition hover:text-sky-200"
            >
              New Connection
            </Link>

            <Link
              to="/support"
              className="transition hover:text-sky-200"
            >
              Help Center
            </Link>

            <Link
              to="/contact"
              className="
                inline-flex items-center gap-1.5
                transition hover:text-sky-200
              "
            >
              <Headphones size={13} />
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="bg-[#0868ad] text-white">
        <div
          className="
            container-page flex h-[76px]
            items-center justify-between gap-3
          "
        >
          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenus}
            className="
              shrink-0 rounded-lg bg-white
              px-2 py-2 shadow-sm
              transition hover:shadow-md
              sm:px-3
            "
            aria-label="MetaLink Home"
          >
            <Brand />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Primary navigation"
            className="
              hidden h-full items-center gap-0.5 xl:flex
            "
          >
            <Link
              to="/"
              onMouseEnter={() => setActiveMenu(null)}
              onFocus={() => setActiveMenu(null)}
              className="
                rounded-xl px-3 py-3
                text-[13px] font-bold
                transition hover:bg-white/15
              "
            >
              Home
            </Link>

            {megaNavigation
              .slice(0, 5)
              .map(desktopMenuButton)}
          </nav>

          {/* DESKTOP RIGHT ACTIONS */}
          <div className="hidden items-center gap-1 xl:flex">
            <button
              type="button"
              aria-label={
                searchOpen ? "Close search" : "Search site sections"
              }
              aria-expanded={searchOpen}
              aria-controls="header-site-search"
              onMouseEnter={() => setActiveMenu(null)}
              onClick={() => {
                setSearchOpen((current) => !current);
                setActiveMenu(null);
              }}
              className="
                rounded-xl p-2.5
                transition hover:bg-white/15
              "
            >
              {searchOpen ? (
                <X size={19} />
              ) : (
                <Search size={19} />
              )}
            </button>

            {megaNavigation
              .slice(5)
              .map(desktopMenuButton)}
          </div>

          {/* TABLET CTA */}
          <Link
            to="/contact"
            onClick={closeMenus}
            className="
              ml-auto hidden whitespace-nowrap
              rounded-full bg-[#ffc83d]
              px-4 py-3 text-xs font-extrabold
              text-[#082f54] transition
              hover:bg-yellow-300
              md:inline-flex xl:hidden
            "
          >
            Get Connected
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            aria-label={
              mobileOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => {
              setMobileOpen((current) => !current);
              setActiveMenu(null);
              setSearchOpen(false);
            }}
            className="
              ml-auto rounded-xl p-2
              transition hover:bg-white/15
              md:ml-0 xl:hidden
            "
          >
            {mobileOpen ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>
        </div>
      </div>

      {/* DESKTOP MEGA MENU */}
      {activeItem && (
        <div className="relative hidden xl:block">
          <MegaMenu
            key={activeItem.id}
            panelId={`mega-${activeItem.id}`}
            item={activeItem}
            onNavigate={closeMenus}
          />
        </div>
      )}

      {/* SEARCH PANEL */}
      {searchOpen && (
        <form
          id="header-site-search"
          onSubmit={submitSearch}
          role="search"
          className="
            absolute right-3 top-full z-50
            flex w-[min(440px,calc(100vw-24px))]
            gap-2 rounded-b-2xl
            border border-slate-100 bg-white
            p-4 shadow-xl sm:right-6
          "
        >
          <label
            className="sr-only"
            htmlFor="site-search"
          >
            Search site sections
          </label>

          <input
            id="site-search"
            autoFocus
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
            placeholder="Search plans, Wi-Fi, business..."
            className="
              min-w-0 flex-1 rounded-xl
              border border-slate-200
              px-3 py-2 text-sm text-slate-900
              outline-none
              focus:border-[#0868ad]
              focus:ring-2 focus:ring-blue-100
            "
          />

          <button
            type="submit"
            className="
              rounded-xl bg-[#0868ad]
              px-4 py-2 text-xs font-bold
              text-white transition
              hover:bg-[#07558d]
            "
          >
            Go
          </button>
        </form>
      )}

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="
            max-h-[calc(100dvh-76px)]
            overflow-y-auto overscroll-contain
            border-t border-blue-100
            bg-white px-5 pb-6
            shadow-xl xl:hidden
          "
        >
          <Link
            to="/"
            onClick={closeMenus}
            className="
              block border-b border-slate-100
              py-4 text-sm font-extrabold
              text-[#143b5c]
            "
          >
            Home
          </Link>

          {megaNavigation.map((item) => {
            const expanded =
              mobileSection === item.id;

            const links =
              item.kind === "enterprise"
                ? item.columns.flatMap(
                    (column) => column.links
                  )
                : item.cards.map((card) => ({
                    label: card.title,
                    to: card.to,
                  }));

            return (
              <div
                key={item.id}
                className="border-b border-slate-100"
              >
                <div className="flex items-center justify-between gap-3">
                  <Link
                    to={item.to}
                    onClick={closeMenus}
                    className="
                      flex-1 py-4 text-sm
                      font-extrabold text-[#143b5c]
                      transition hover:text-[#0868ad]
                    "
                  >
                    {item.label}
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection((current) =>
                        current === item.id
                          ? null
                          : item.id
                      )
                    }
                    aria-expanded={expanded}
                    aria-controls={`mobile-${item.id}`}
                    aria-label={`Toggle ${item.label} links`}
                    className="
                      rounded-xl p-3
                      text-[#0868ad]
                      transition hover:bg-[#eaf6ff]
                    "
                  >
                    <ChevronDown
                      size={18}
                      className={`
                        transition-transform duration-200
                        ${expanded ? "rotate-180" : ""}
                      `}
                    />
                  </button>
                </div>

                {expanded && (
                  <div
                    id={`mobile-${item.id}`}
                    className="
                      mb-3 space-y-1
                      rounded-xl bg-[#f0f8ff] p-2
                    "
                  >
                    {links.map((link, index) => (
                      <Link
                        key={`${link.label}-${index}`}
                        to={link.to}
                        onClick={closeMenus}
                        className="
                          flex items-center
                          justify-between gap-3
                          rounded-lg px-3 py-3
                          text-[13px] font-semibold
                          text-slate-700
                          transition hover:bg-white
                          hover:text-[#0069b5]
                        "
                      >
                        <span>{link.label}</span>

                        <ArrowRight
                          size={14}
                          className="shrink-0"
                        />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* MOBILE CTA */}
          <Link
            to="/contact"
            onClick={closeMenus}
            className="
              mt-5 flex items-center
              justify-center gap-2
              rounded-full bg-[#ffc83d]
              px-5 py-3 text-sm
              font-extrabold text-[#082f54]
              transition hover:bg-yellow-300
            "
          >
            Get Connected
            <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}
