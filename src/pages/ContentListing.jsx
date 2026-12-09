
import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Newspaper,
  BookOpen,
  Gift,
  Search,
  CalendarDays,
  ImageOff,
} from "lucide-react";

import { contents, contentTypes } from "../data/content";

const icons = {
  news: Newspaper,
  blogs: BookOpen,
  offers: Gift,
};

const gradients = {
  news: "from-[#082d50] to-[#087db5]",
  blogs: "from-[#075080] to-[#39a6d9]",
  offers: "from-[#082d50] to-[#315baf]",
};

export function ContentImage({ item }) {
  const [failed, setFailed] = useState(false);
  const Icon = icons[item.type] || ImageOff;

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${
        gradients[item.type]
      }`}
    >
      {!failed && item.image ? (
        <img
          src={item.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full min-h-[180px] items-center justify-center">
          <div className="absolute h-44 w-44 rounded-full border border-white/20" />
          <Icon
            size={70}
            strokeWidth={1.3}
            className="relative text-white/80"
          />
        </div>
      )}
    </div>
  );
}

export default function ContentListing() {
  const { pathname } = useLocation();
  const type = pathname.split("/")[1];

  const config = contentTypes[type] || contentTypes.news;
  const currentType = contentTypes[type] ? type : "news";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const items = contents.filter(
    (item) => item.type === currentType
  );

  const categories = [
    "All",
    ...new Set(items.map((item) => item.category)),
  ];

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const matchesCategory =
          category === "All" || item.category === category;

        const matchesSearch = [
          item.title,
          item.excerpt,
          item.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase());

        return matchesCategory && matchesSearch;
      }),
    [items, category, search]
  );

  const Icon = icons[currentType];

  return (
    <>
      {/* Compact Banner */}
      <section className="metalink-inner-hero relative overflow-hidden bg-gradient-to-r from-[#082d50] via-[#075080] to-[#087db5] text-white">
        <div className="container-page py-12 sm:py-14">
          <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[.18em] text-sky-200">
            <Icon size={18} />
            {config.eyebrow}
          </span>

          <h1 className="mt-4 text-3xl font-black sm:text-4xl">
            {config.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200">
            {config.description}
          </p>
        </div>
      </section>

      <section className="section-space bg-[#f2f8fc]">
        <div className="container-page">
          {/* Page Navigation */}
          <div className="flex flex-wrap gap-3">
            {Object.entries(contentTypes).map(([key, value]) => (
              <Link
                key={key}
                to={value.path}
                className={`rounded-full px-5 py-3 text-xs font-bold transition ${
                  currentType === key
                    ? "bg-[#082d50] text-white"
                    : "border border-[#dcecf5] bg-white text-slate-600 hover:bg-[#e5f3fc]"
                }`}
              >
                {value.title}
              </Link>
            ))}
          </div>

          {/* Section Title */}
          <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#087db5]">
                DISCOVER CONTENT
              </span>

              <h2 className="mt-3 text-3xl font-black text-navy">
                Explore {config.title}
              </h2>

              <p className="mt-3 text-sm text-slate-600">
                {filtered.length} result(s) found
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                aria-label="Search content"
                placeholder="Search articles..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-xl border border-[#dcecf5] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#087db5]"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${
                  category === item
                    ? "bg-[#087db5] text-white"
                    : "border border-[#dcecf5] bg-white text-slate-600 hover:bg-[#e8f5fd]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Content Cards */}
          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#dcecf5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="h-[210px] overflow-hidden">
                    <ContentImage item={item} />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#e8f5fd] px-3 py-1.5 text-[11px] font-bold text-[#087db5]">
                        {item.category}
                      </span>

                      {item.isDemo && (
                        <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-800">
                          Demo
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-xl font-black leading-snug text-navy">
                      {item.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                      {item.excerpt}
                    </p>

                    <Link
                      to={`${config.path}/${item.slug}`}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#087db5] hover:underline"
                    >
                      {currentType === "offers"
                        ? "View Offer Details"
                        : "Read More"}
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-[26px] bg-white p-14 text-center">
              <Search
                size={38}
                className="mx-auto text-[#087db5]"
              />
              <h3 className="mt-5 text-xl font-black text-navy">
                No content found
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                Try another search or category.
              </p>
            </div>
          )}

          <p className="mt-8 text-center text-xs text-slate-500">
            Demonstration content only. Verified news,
            articles and approved offers will replace
            examples before launch.
          </p>
        </div>
      </section>
    </>
  );
}
