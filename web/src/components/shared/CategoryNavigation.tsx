import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { CategoryList } from "./CategoryList";

export function CategoryNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsOpen(false);
    setSelectedCategory(null);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target))
        closeMenu();
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", handleOutsideClick);
  }, [isOpen]);

  return (
    <div
      ref={menu}
      className="relative col-span-full lg:col-span-1"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          closeMenu();
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        aria-expanded={isOpen}
        aria-controls="marketplace-categories"
        onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
        className="flex min-h-12 w-full cursor-pointer items-center gap-2 bg-secondary px-4 text-left font-semibold text-secondary-foreground focus-visible:-outline-offset-4 lg:bg-ink lg:text-market-paper lg:focus-visible:outline-market-paper"
      >
        <Menu aria-hidden="true" className="size-5" />
        Browse categories
        <ChevronDown
          aria-hidden="true"
          className={isOpen ? "ml-auto size-4 rotate-180" : "ml-auto size-4"}
        />
      </button>

      <CategoryList
        id="marketplace-categories"
        hidden={!isOpen}
        destination="/products"
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onSelect={closeMenu}
      />
    </div>
  );
}
