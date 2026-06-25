import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch, AppThunk } from "./store";

export { store } from "./store";
export type { RootState, AppDispatch, AppThunk } from "./store";

export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Read one top-level slice only: `useAppSelector((s) => s.jobs)`.
 * No transforms in the callback — use `useMemo` in the component. No selector modules.
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
