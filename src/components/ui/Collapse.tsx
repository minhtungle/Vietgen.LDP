"use client";

import { useSyncExternalStore, type ComponentPropsWithoutRef, type ReactNode } from "react";

/**
 * Thay thế `data-toggle="collapse"` của Bootstrap 4 (jQuery).
 * Trạng thái mở/đóng nằm trong một store nhỏ để <CollapseToggle> và <Collapse>
 * (ở hai chỗ khác nhau trong cây) cùng dùng, kèm hành vi "accordion":
 * mở một mục sẽ đóng các mục khác cùng `group` (tương đương `data-parent`).
 */
const defaults = new Map<string, boolean>();
const overrides = new Map<string, boolean>();
const groupOf = new Map<string, string>();
const members = new Map<string, Set<string>>();
const listeners = new Set<() => void>();

const isOpen = (id: string) => overrides.get(id) ?? defaults.get(id) ?? false;
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

function register(id: string, defaultOpen: boolean, group?: string) {
  defaults.set(id, defaultOpen);
  if (group) {
    groupOf.set(id, group);
    if (!members.has(group)) members.set(group, new Set());
    members.get(group)!.add(id);
  }
}

function toggle(id: string) {
  const next = !isOpen(id);
  if (next) {
    const group = groupOf.get(id);
    if (group) for (const other of members.get(group) ?? []) if (other !== id) overrides.set(other, false);
  }
  overrides.set(id, next);
  listeners.forEach((fn) => fn());
}

function useOpen(id: string, serverDefault: boolean) {
  return useSyncExternalStore(
    subscribe,
    () => isOpen(id),
    () => serverDefault,
  );
}

type CollapseProps = Omit<ComponentPropsWithoutRef<"div">, "id"> & {
  id: string;
  group?: string;
  defaultOpen?: boolean;
  children?: ReactNode;
};

export function Collapse({ id, group, defaultOpen = false, className, children, ...rest }: CollapseProps) {
  register(id, defaultOpen, group);
  const open = useOpen(id, defaultOpen);
  return (
    <div id={id} className={["collapse", open && "show", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </div>
  );
}

type ToggleProps = ComponentPropsWithoutRef<"button"> & { target: string };

export function CollapseToggle({ target, className, children, ...rest }: ToggleProps) {
  const open = useOpen(target, false);
  return (
    <button
      type="button"
      {...rest}
      className={[...(className?.split(/\s+/) ?? []).filter((c) => c && c !== "collapsed"), !open && "collapsed"].filter(Boolean).join(" ")}
      aria-expanded={open}
      aria-controls={target}
      onClick={() => toggle(target)}
    >
      {children}
    </button>
  );
}
