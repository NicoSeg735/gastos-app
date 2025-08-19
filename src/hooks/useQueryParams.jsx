import { useSearchParams } from "react-router-dom";
import { useCallback } from "react";

export function useQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParam = useCallback((key, defaultValue = "") => {
    return searchParams.get(key) ?? defaultValue;
  }, [searchParams]);

  const setParam = useCallback((key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  return { searchParams, getParam, setParam };
}
