import { useDispatch, useSelector, useStore, type TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch, AppThunk } from "./store";

export { store } from "./store";
export type { RootState, AppDispatch, AppThunk } from "./store";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppStore = () => useStore<RootState>();

/**
 * Read one top-level slice only: `useAppSelector((s) => s.jobs)`.
 * No transforms in the callback — use `useMemo` in the component. No selector modules.
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
